import time
import json
import re
import os
from urllib.parse import urljoin
from bs4 import BeautifulSoup
from geopy.geocoders import Nominatim


# ==========================================================
# 🧹 Limpieza de ubicaciones
# ==========================================================
def limpiar_ubicacion(ubicacion):
    """Corrige direcciones pegadas y asegura incluir 'Ciudad de México'."""
    if not ubicacion:
        return ""

    ubicacion = re.sub(r"([a-záéíóú])([A-ZÁÉÍÓÚ])", r"\1, \2", ubicacion)
    ubicacion = ubicacion.replace(",,", ",").replace("  ", " ").strip()

    if "Ciudad de México" not in ubicacion:
        ubicacion += ", Ciudad de México"

    return ubicacion


# ==========================================================
# 🏠 Scraper con detección de precio y geolocalización
# ==========================================================
def scrape_inmuebles24_selenium(url, max_pages=2):
    from selenium import webdriver
    from selenium.webdriver.chrome.service import Service
    from selenium.webdriver.chrome.options import Options
    from webdriver_manager.chrome import ChromeDriverManager

    chrome_options = Options()
    chrome_options.add_argument("--disable-blink-features=AutomationControlled")
    chrome_options.add_argument("--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64)")
    chrome_options.add_experimental_option("excludeSwitches", ["enable-automation"])
    chrome_options.add_experimental_option("useAutomationExtension", False)
    # chrome_options.add_argument("--headless")  # Actívalo si no quieres abrir el navegador

    try:
        driver = webdriver.Chrome(
            service=Service(ChromeDriverManager().install()), options=chrome_options
        )
        driver.execute_script(
            "Object.defineProperty(navigator, 'webdriver', {get: () => undefined})"
        )
    except Exception as e:
        print("❌ Error iniciando Chrome WebDriver:", e)
        return []

    propiedades = []
    geolocator = Nominatim(user_agent="urbi_scraper")
    cache_coords = {}

    try:
        for page in range(1, max_pages + 1):
            print(f"\n🌐 Scrapeando página {page}...")
            page_url = url if page == 1 else f"{url}?pagina={page}"
            driver.get(page_url)
            time.sleep(3)

            # Scroll para cargar todo el contenido
            for _ in range(3):
                driver.execute_script("window.scrollBy(0, document.body.scrollHeight/2);")
                time.sleep(1.5)

            soup = BeautifulSoup(driver.page_source, "html.parser")
            listings = soup.find_all("div", {"data-id": True}) or soup.find_all("article")
            print(f"📋 Listados encontrados: {len(listings)}")

            for listing in listings:
                try:
                    prop = {"id": listing.get("data-id", "")}

                    # ====== Título ======
                    titulo_tag = listing.find(["h2", "h3"])
                    prop["titulo"] = titulo_tag.get_text(strip=True) if titulo_tag else ""

                    # ====== Precio ======
                    precio = None
                    precio_div = listing.find("div", {"data-qa": "POSTING_CARD_PRICE"})
                    if precio_div:
                        precio = precio_div.get_text(strip=True)

                    if not precio:
                        alt_precio = listing.find(
                            ["div", "span", "p"],
                            class_=lambda x: x and "price" in str(x).lower()
                        )
                        if alt_precio:
                            precio = alt_precio.get_text(strip=True)

                    if not precio:
                        for tag in listing.find_all(["div", "span", "p"]):
                            txt = tag.get_text(strip=True)
                            if ("$" in txt or "MN" in txt) and re.search(r"\d", txt):
                                precio = txt
                                break

                    prop["precio"] = (
                        re.sub(r"\s+", " ", precio).strip()
                        if precio
                        else "Precio no disponible"
                    )

                    # ====== Ubicación ======
                    ubicacion = (
                        listing.find("div", class_=lambda x: x and "location" in str(x).lower())
                        or listing.find("span", class_=lambda x: x and "location" in str(x).lower())
                    )
                    prop["ubicacion"] = ubicacion.get_text(strip=True) if ubicacion else ""

                    # ====== Características ======
                    caracteristicas = listing.find_all(
                        ["span", "div"], class_=lambda x: x and "feature" in str(x).lower()
                    )
                    prop["caracteristicas"] = [
                        c.get_text(strip=True) for c in caracteristicas if c.get_text(strip=True)
                    ]

                    # ====== URL ======
                    link = listing.find("a", href=True)
                    prop["url"] = (
                        urljoin("https://www.inmuebles24.com", link["href"]) if link else ""
                    )

                    # ====== Imágenes ======
                    imgs = listing.find_all("img")
                    prop["imagenes"] = list(
                        set(
                            img.get("src")
                            or img.get("data-src")
                            or img.get("data-lazy-src")
                            for img in imgs
                            if img.get("src") or img.get("data-src") or img.get("data-lazy-src")
                        )
                    )

                    # ====== GEOLOCALIZACIÓN con Fallback ======
                    lat, lon = None, None
                    if prop["ubicacion"]:
                        ubicacion_limpia = limpiar_ubicacion(prop["ubicacion"])

                        if ubicacion_limpia in cache_coords:
                            lat, lon = cache_coords[ubicacion_limpia]
                        else:
                            try:
                                location = geolocator.geocode(ubicacion_limpia, timeout=10)
                                if location:
                                    lat, lon = location.latitude, location.longitude
                                    cache_coords[ubicacion_limpia] = (lat, lon)
                                    print(f"📍 {ubicacion_limpia} → ({lat:.5f}, {lon:.5f})")
                                else:
                                    base_lat, base_lon = 19.4326, -99.1332
                                    offset_lat = (
                                        0.05 - 0.1 * (hash(ubicacion_limpia) % 100) / 100
                                    )
                                    offset_lon = (
                                        0.05 - 0.1 * (hash(ubicacion_limpia[::-1]) % 100) / 100
                                    )
                                    lat, lon = base_lat + offset_lat, base_lon + offset_lon
                                    print(
                                        f"🟡 Coordenadas simuladas para {ubicacion_limpia}: ({lat:.5f}, {lon:.5f})"
                                    )
                            except Exception:
                                base_lat, base_lon = 19.4326, -99.1332
                                offset_lat = (
                                    0.05 - 0.1 * (hash(ubicacion_limpia) % 100) / 100
                                )
                                offset_lon = (
                                    0.05 - 0.1 * (hash(ubicacion_limpia[::-1]) % 100) / 100
                                )
                                lat, lon = base_lat + offset_lat, base_lon + offset_lon
                                print(
                                    f"⚠️ Fallback aplicado a {ubicacion_limpia}: ({lat:.5f}, {lon:.5f})"
                                )

                    prop["latitud"] = lat
                    prop["longitud"] = lon

                    if prop["titulo"]:
                        propiedades.append(prop)

                except Exception as e:
                    print(f"⚠️ Error procesando listado: {e}")
                    continue

            time.sleep(3)

    except Exception as e:
        print("❌ Error general:", e)
    finally:
        driver.quit()

    return propiedades


# ==========================================================
# 💾 Guardar JSON para el frontend
# ==========================================================
def guardar_json(propiedades, filename="../public/datos_inmuebles.json"):
    os.makedirs(os.path.dirname(filename), exist_ok=True)
    with open(filename, "w", encoding="utf-8") as f:
        json.dump(propiedades, f, ensure_ascii=False, indent=2)
    print(f"\n✅ Archivo guardado: {filename} ({len(propiedades)} propiedades)")


# ==========================================================
# 🚀 Ejecución principal
# ==========================================================
if __name__ == "__main__":
    url = "https://www.inmuebles24.com/inmuebles-en-venta-en-ciudad-de-mexico.html"

    print("=" * 60)
    print("🏙️  SCRAPER INMUEBLES24 - URBI.AI Edition")
    print("=" * 60)

    propiedades = scrape_inmuebles24_selenium(url, max_pages=2)
    print(f"\n📦 Total scrapeadas: {len(propiedades)}")

    if propiedades:
        guardar_json(propiedades)
        print("\n📊 Ejemplo de resultados:")
        for i, p in enumerate(propiedades[:3], start=1):
            print(f"\n{i}. {p['titulo']}")
            print(f"   💰 Precio: {p['precio']}")
            print(f"   📍 Ubicación: {p['ubicacion']}")
            print(f"   🌎 Coordenadas: {p['latitud']}, {p['longitud']}")
            print(f"   🔗 {p['url']}")
    else:
        print("\n⚠️ No se obtuvieron propiedades.")
