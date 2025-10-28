import { useState, useEffect } from "react";
import {
  X,
  TrendingUp,
  Shield,
  Home,
  BarChart3,
  PlayCircle,
} from "lucide-react";

export function SimulatorModal({ zone, onClose }) {
  // Estados del formulario
  const [inversion, setInversion] = useState(1500000);
  const [giro, setGiro] = useState("Renta Residencial");
  const [horizonte, setHorizonte] = useState("3 años");

  // Estado de simulación
  const [metrics, setMetrics] = useState(null);
  const [simulado, setSimulado] = useState(false);

  const handleSimular = () => {
    if (!zone) return;

    // === Datos base ===
    const tasaROI = (zone.urbi_score / 10) * 0.18;
    const plusvaliaAnual = (zone.plusvalia_score / 10) * 0.12;
    const seguridad = zone.seguridad_score;
    const riesgo = seguridad < 5 ? "Alto" : seguridad < 7 ? "Medio" : "Bajo";
    const años = parseInt(horizonte) || 3;
    const roiTotal = tasaROI * años;
    const ganancia = inversion * roiTotal;

    // === Recomendaciones ===
    let recomendacion = "";
    if (tasaROI > 0.14 && riesgo === "Bajo") {
      recomendacion =
        "Zona ideal para inversión patrimonial. Retornos sostenibles y bajo riesgo.";
    } else if (tasaROI > 0.1 && riesgo === "Medio") {
      recomendacion =
        "Zona con buen retorno y riesgo moderado. Ideal para inversión diversificada.";
    } else {
      recomendacion =
        "Zona con alta volatilidad. Se recomienda cautela o coinversión.";
    }

    let estrategia = "";
    if (giro === "Comercial" && riesgo !== "Alto") {
      estrategia =
        "Alta movilidad y flujo de personas. Ideal para negocios de servicios o retail.";
    } else if (giro === "Turístico" && plusvaliaAnual > 0.09) {
      estrategia =
        "Zona con potencial turístico. Enfocar en renta temporal o boutique.";
    } else if (giro === "Desarrollo Urbano") {
      estrategia =
        "Área en crecimiento. Ideal para desarrollos verticales o multifamiliares.";
    } else {
      estrategia = "Mercado estable. Recomendado para renta de larga estancia.";
    }

    setMetrics({
      roi: (tasaROI * 100).toFixed(1),
      plusvalia: (plusvaliaAnual * 100).toFixed(1),
      riesgo,
      recomendacion,
      estrategia,
      años,
      ganancia,
    });

    setSimulado(true);
  };

  if (!zone) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-[380px] shadow-2xl border border-gray-200 dark:border-gray-700 relative">
        {/* === Botón cerrar === */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition"
        >
          <X size={22} />
        </button>

        {/* === Encabezado === */}
        <h2 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-1">
          <BarChart3 className="text-purple-600" /> Simulación Financiera
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
          Colonia:{" "}
          <b className="uppercase text-gray-800 dark:text-white">
            {zone.colonia}
          </b>
        </p>

        {/* === Formulario inicial === */}
        {!simulado && (
          <>
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl space-y-3 mb-4">
              <h3 className="font-semibold text-gray-800 dark:text-white text-sm mb-1">
                Parámetros de inversión
              </h3>

              <div className="flex flex-col gap-2 text-sm text-gray-700 dark:text-gray-200">
                <div className="flex justify-between items-center">
                  <span>Monto (MXN):</span>
                  <input
                    type="number"
                    value={inversion}
                    onChange={(e) => setInversion(Number(e.target.value))}
                    className="border border-gray-300 dark:border-gray-600 rounded-md px-2 py-1 w-32 bg-white dark:bg-gray-900"
                  />
                </div>

                <div className="flex justify-between items-center">
                  <span>Giro:</span>
                  <select
                    value={giro}
                    onChange={(e) => setGiro(e.target.value)}
                    className="border border-gray-300 dark:border-gray-600 rounded-md px-2 py-1 w-40 bg-white dark:bg-gray-900"
                  >
                    <option>Renta Residencial</option>
                    <option>Comercial</option>
                    <option>Turístico</option>
                    <option>Desarrollo Urbano</option>
                  </select>
                </div>

                <div className="flex justify-between items-center">
                  <span>Horizonte:</span>
                  <select
                    value={horizonte}
                    onChange={(e) => setHorizonte(e.target.value)}
                    className="border border-gray-300 dark:border-gray-600 rounded-md px-2 py-1 w-28 bg-white dark:bg-gray-900"
                  >
                    <option>1 año</option>
                    <option>3 años</option>
                    <option>5 años</option>
                    <option>10 años</option>
                  </select>
                </div>
              </div>
            </div>

            {/* === Botón de acción === */}
            <button
              onClick={handleSimular}
              className="w-full py-2.5 mt-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition"
            >
              <PlayCircle size={18} /> Realizar simulación
            </button>
          </>
        )}

        {/* === Resultados de la simulación === */}
        {simulado && metrics && (
          <div className="space-y-3 mt-2 animate-fadeIn">
            <div className="flex justify-between items-center text-gray-700 dark:text-gray-200">
              <span className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                ROI estimado
              </span>
              <b className="text-green-600 dark:text-green-400">
                {metrics.roi}% anual
              </b>
            </div>

            <div className="flex justify-between items-center text-gray-700 dark:text-gray-200">
              <span className="flex items-center gap-2">
                <Home className="w-4 h-4 text-blue-500" />
                Plusvalía
              </span>
              <b className="text-blue-600 dark:text-blue-400">
                {metrics.plusvalia}%
              </b>
            </div>

            <div className="flex justify-between items-center text-gray-700 dark:text-gray-200">
              <span className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-500" />
                Riesgo
              </span>
              <b
                className={
                  metrics.riesgo === "Bajo"
                    ? "text-green-600 dark:text-green-400"
                    : metrics.riesgo === "Medio"
                    ? "text-yellow-600 dark:text-yellow-400"
                    : "text-red-600 dark:text-red-400"
                }
              >
                {metrics.riesgo}
              </b>
            </div>

            <hr className="my-3 border-gray-300 dark:border-gray-700" />

            <p className="text-sm text-gray-700 dark:text-gray-300">
              Invirtiendo <b>${inversion.toLocaleString("es-MX")}</b> MXN en el
              giro <b>{giro}</b> durante <b>{horizonte}</b>, se estima una
              ganancia total de{" "}
              <b className="text-green-600 dark:text-green-400">
                ${metrics.ganancia.toLocaleString("es-MX")}
              </b>{" "}
              MXN.
            </p>

            <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-xl text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              <p className="font-semibold mb-1 text-gray-900 dark:text-white">
                💡 Insight:
              </p>
              <p className="mb-2">{metrics.recomendacion}</p>
            </div>

            <div className="bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-xl p-3 shadow-md">
              <p className="font-semibold">Estrategia Recomendada</p>
              <p className="text-sm mt-1">{metrics.estrategia}</p>
            </div>

            {/* Botón para reiniciar */}
            <button
              onClick={() => setSimulado(false)}
              className="w-full mt-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              Nueva simulación
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
