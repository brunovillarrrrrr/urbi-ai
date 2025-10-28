import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export const CloudSceneThree = () => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const animationIdRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });

  // Geometrías y materiales memoizados con estilo neón
  const sharedGeometries = useMemo(
    () => ({
      sphere: new THREE.IcosahedronGeometry(1, 5),
      ring: new THREE.TorusGeometry(3, 0.08, 16, 100),
      ring2: new THREE.TorusGeometry(3.5, 0.08, 16, 100),
      particle: new THREE.SphereGeometry(0.04, 8, 8),
      cube: new THREE.BoxGeometry(0.05, 0.05, 0.05),
    }),
    []
  );

  const sharedMaterials = useMemo(
    () => ({
      sphereMaterial: new THREE.MeshStandardMaterial({
        color: 0x5c8dff, // Azul Eléctrico
        metalness: 0.9,
        roughness: 0.1,
        emissive: 0x5c8dff,
        emissiveIntensity: 0.3,
        wireframe: false,
      }),
      ring1Material: new THREE.MeshStandardMaterial({
        color: 0x5c8dff, // Azul Eléctrico
        metalness: 0.9,
        roughness: 0.1,
        emissive: 0x5c8dff,
        emissiveIntensity: 0.4,
      }),
      ring2Material: new THREE.MeshStandardMaterial({
        color: 0xe846f8, // Magenta Neón
        metalness: 0.9,
        roughness: 0.1,
        transparent: true,
        opacity: 0.5,
        emissive: 0xe846f8,
        emissiveIntensity: 0.3,
      }),
    }),
    []
  );

  useEffect(() => {
    if (!containerRef.current) {
      console.log("CloudSceneThree: containerRef not ready");
      return;
    }

    console.log("CloudSceneThree: Initializing scene...");

    // ==================== SCENE SETUP ====================
    const scene = new THREE.Scene();
    scene.background = null; // Transparente para que se vea sobre el fondo de la página
    scene.fog = new THREE.Fog(0x0a0a0a, 5, 15); // Niebla para profundidad
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 8;

    // Renderer setup con optimizaciones
    const renderer = new THREE.WebGLRenderer({
      alpha: true, // Habilitar transparencia
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0); // Fondo completamente transparente

    const width = containerRef.current.clientWidth || window.innerWidth;
    const height = containerRef.current.clientHeight || window.innerHeight;

    console.log("CloudSceneThree: Container dimensions:", { width, height });

    if (width === 0 || height === 0) {
      console.error("CloudSceneThree: Container has zero dimensions!");
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Asegurar que el canvas tenga estilos correctos
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.top = '0';
    renderer.domElement.style.left = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    console.log("CloudSceneThree: Canvas appended successfully");

    // ==================== LIGHTING (Estilo neón) ====================
    const ambientLight = new THREE.AmbientLight(0x5c8dff, 0.3);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x5c8dff, 2, 50); // Azul Eléctrico
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xe846f8, 1.5, 50); // Magenta Neón
    pointLight2.position.set(-5, -5, -5);
    scene.add(pointLight2);

    const spotLight = new THREE.SpotLight(0x5c8dff, 1.5);
    spotLight.position.set(0, 10, 0);
    spotLight.angle = 0.6;
    spotLight.penumbra = 1;
    spotLight.decay = 2;
    scene.add(spotLight);

    // ==================== MAIN SPHERE (Más brillante) ====================
    const sphere = new THREE.Mesh(
      sharedGeometries.sphere,
      sharedMaterials.sphereMaterial
    );
    sphere.scale.set(2.2, 2.2, 2.2);
    scene.add(sphere);

    const originalPositions =
      sharedGeometries.sphere.attributes.position.array.slice();

    // ==================== ROTATING RINGS (Más brillantes) ====================
    const ring1 = new THREE.Mesh(
      sharedGeometries.ring,
      sharedMaterials.ring1Material
    );
    scene.add(ring1);

    const ring2 = new THREE.Mesh(
      sharedGeometries.ring2,
      sharedMaterials.ring2Material
    );
    scene.add(ring2);

    // ==================== INSTANCED PARTICLES (Estilo confetti pixelado) ====================
    const particleCount = 300;
    const particleGeometry = sharedGeometries.cube; // Usar cubos en vez de esferas

    // Crear dos grupos de partículas con diferentes colores
    const particleMaterialBlue = new THREE.MeshStandardMaterial({
      color: 0x5c8dff, // Azul Eléctrico
      metalness: 0.8,
      roughness: 0.2,
      emissive: 0x5c8dff,
      emissiveIntensity: 0.6,
    });

    const particleMaterialMagenta = new THREE.MeshStandardMaterial({
      color: 0xe846f8, // Magenta Neón
      metalness: 0.8,
      roughness: 0.2,
      emissive: 0xe846f8,
      emissiveIntensity: 0.6,
    });

    const instancedParticlesBlue = new THREE.InstancedMesh(
      particleGeometry,
      particleMaterialBlue,
      Math.floor(particleCount * 0.7) // 70% azul
    );

    const instancedParticlesMagenta = new THREE.InstancedMesh(
      particleGeometry,
      particleMaterialMagenta,
      Math.floor(particleCount * 0.3) // 30% magenta
    );

    const blueCount = Math.floor(particleCount * 0.7);
    const magentaCount = Math.floor(particleCount * 0.3);

    const particlesDataBlue = Array.from({ length: blueCount }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14
      ),
      originalPosition: new THREE.Vector3(),
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.03,
        (Math.random() - 0.5) * 0.03,
        (Math.random() - 0.5) * 0.03
      ),
      rotationSpeed: new THREE.Vector3(
        Math.random() * 0.02,
        Math.random() * 0.02,
        Math.random() * 0.02
      ),
      phase: Math.random() * Math.PI * 2,
      disperseVelocity: new THREE.Vector3(),
      isDispersing: false,
    }));

    const particlesDataMagenta = Array.from({ length: magentaCount }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14
      ),
      originalPosition: new THREE.Vector3(),
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.03,
        (Math.random() - 0.5) * 0.03,
        (Math.random() - 0.5) * 0.03
      ),
      rotationSpeed: new THREE.Vector3(
        Math.random() * 0.02,
        Math.random() * 0.02,
        Math.random() * 0.02
      ),
      phase: Math.random() * Math.PI * 2,
      disperseVelocity: new THREE.Vector3(),
      isDispersing: false,
    }));

    particlesDataBlue.forEach((data) => {
      data.originalPosition.copy(data.position);
    });

    particlesDataMagenta.forEach((data) => {
      data.originalPosition.copy(data.position);
    });

    const dummy = new THREE.Object3D();

    particlesDataBlue.forEach((data, i) => {
      dummy.position.copy(data.position);
      dummy.updateMatrix();
      instancedParticlesBlue.setMatrixAt(i, dummy.matrix);
    });
    instancedParticlesBlue.instanceMatrix.needsUpdate = true;
    scene.add(instancedParticlesBlue);

    particlesDataMagenta.forEach((data, i) => {
      dummy.position.copy(data.position);
      dummy.updateMatrix();
      instancedParticlesMagenta.setMatrixAt(i, dummy.matrix);
    });
    instancedParticlesMagenta.instanceMatrix.needsUpdate = true;
    scene.add(instancedParticlesMagenta);

    // ==================== GRID FLOOR (Estilo cyberpunk) ====================
    const gridHelper = new THREE.GridHelper(20, 20, 0x5c8dff, 0x222222); // Azul Eléctrico y Gris Oscuro
    gridHelper.position.y = -5;
    gridHelper.material.opacity = 0.3;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // ==================== FLOATING CUBES (En vez de esferas) ====================
    const floatingCubes = [];

    for (let i = 0; i < 5; i++) {
      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.4, 0.4),
        new THREE.MeshStandardMaterial({
          color: i % 2 === 0 ? 0x5c8dff : 0xe846f8, // Alternar entre Azul Eléctrico y Magenta Neón
          metalness: 0.9,
          roughness: 0.1,
          emissive: i % 2 === 0 ? 0x5c8dff : 0xe846f8,
          emissiveIntensity: 0.4,
        })
      );
      const angle = (i / 5) * Math.PI * 2;
      cube.position.set(Math.cos(angle) * 4.5, 0, Math.sin(angle) * 4.5);

      floatingCubes.push({
        mesh: cube,
        baseY: cube.position.y,
        speed: 0.4 + Math.random() * 0.4,
        radius: 4.5,
        baseRadius: 4.5,
        rotationSpeed: new THREE.Vector3(
          Math.random() * 0.02,
          Math.random() * 0.02,
          Math.random() * 0.02
        ),
      });
      scene.add(cube);
    }

    // ==================== MOUSE INTERACTION ====================
    const handleMouseMove = (event) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      targetMouseRef.current.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouseRef.current.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

      const mouseVector = new THREE.Vector3(
        targetMouseRef.current.x * 6,
        targetMouseRef.current.y * 6,
        0
      );

      particlesDataBlue.forEach((data) => {
        const distance = data.position.distanceTo(mouseVector);
        const disperseRadius = 4;

        if (distance < disperseRadius) {
          data.isDispersing = true;
          const direction = new THREE.Vector3()
            .subVectors(data.position, mouseVector)
            .normalize();
          data.disperseVelocity.copy(direction.multiplyScalar(0.6));
        }
      });

      particlesDataMagenta.forEach((data) => {
        const distance = data.position.distanceTo(mouseVector);
        const disperseRadius = 4;

        if (distance < disperseRadius) {
          data.isDispersing = true;
          const direction = new THREE.Vector3()
            .subVectors(data.position, mouseVector)
            .normalize();
          data.disperseVelocity.copy(direction.multiplyScalar(0.6));
        }
      });
    };

    containerRef.current.addEventListener("mousemove", handleMouseMove);

    // ==================== ANIMATION LOOP ====================
    const clock = new THREE.Clock();

    let frameCount = 0;
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      const deltaTime = clock.getDelta();

      // Log cada 60 frames para verificar que la animación está corriendo
      if (frameCount % 60 === 0) {
        console.log("CloudSceneThree: Animation running, frame:", frameCount, "elapsed:", elapsedTime.toFixed(2));
      }
      frameCount++;

      // Smooth mouse following
      mouseRef.current.x +=
        (targetMouseRef.current.x - mouseRef.current.x) * 0.05;
      mouseRef.current.y +=
        (targetMouseRef.current.y - mouseRef.current.y) * 0.05;

      // Sphere rotation y pulsación
      sphere.rotation.x += deltaTime * 0.15 + mouseRef.current.y * 0.01;
      sphere.rotation.y += deltaTime * 0.25 + mouseRef.current.x * 0.01;

      const mouseDistance = Math.sqrt(
        mouseRef.current.x ** 2 + mouseRef.current.y ** 2
      );
      const targetScale =
        2.2 + Math.sin(elapsedTime * 2) * 0.1 + mouseDistance * 0.15;
      sphere.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.05
      );

      // Pulse emissive
      sharedMaterials.sphereMaterial.emissiveIntensity =
        0.3 + Math.sin(elapsedTime * 3) * 0.2;

      // Sphere vertex distortion
      const positions = sharedGeometries.sphere.attributes.position;
      for (let i = 0; i < positions.count; i++) {
        const i3 = i * 3;
        const distortion = Math.sin(elapsedTime * 2 + i) * 0.12;

        positions.array[i3] = originalPositions[i3] * (1 + distortion);
        positions.array[i3 + 1] = originalPositions[i3 + 1] * (1 + distortion);
        positions.array[i3 + 2] = originalPositions[i3 + 2] * (1 + distortion);
      }
      positions.needsUpdate = true;

      // Rings rotation
      const mouseSpeed = 1 + mouseDistance * 0.4;
      ring1.rotation.x = elapsedTime * 0.4 * mouseSpeed;
      ring1.rotation.y = elapsedTime * 0.3 * mouseSpeed;

      ring2.rotation.x = -elapsedTime * 0.3 * mouseSpeed;
      ring2.rotation.z = elapsedTime * 0.4 * mouseSpeed;

      // Update particles azules con rotación
      particlesDataBlue.forEach((data, i) => {
        if (data.isDispersing) {
          data.position.add(data.disperseVelocity);
          data.disperseVelocity.multiplyScalar(0.94);

          const returnForce = new THREE.Vector3()
            .subVectors(data.originalPosition, data.position)
            .multiplyScalar(0.03);
          data.position.add(returnForce);

          if (data.position.distanceTo(data.originalPosition) < 0.1) {
            data.isDispersing = false;
            data.disperseVelocity.set(0, 0, 0);
          }
        } else {
          data.position.add(data.velocity);

          if (Math.abs(data.position.x) > 7) data.velocity.x *= -1;
          if (Math.abs(data.position.y) > 7) data.velocity.y *= -1;
          if (Math.abs(data.position.z) > 7) data.velocity.z *= -1;
        }

        const oscillation = Math.sin(elapsedTime * 2 + data.phase) * 0.1;
        dummy.position.copy(data.position);
        dummy.position.y += oscillation;

        // Rotación de cubos
        dummy.rotation.x += data.rotationSpeed.x;
        dummy.rotation.y += data.rotationSpeed.y;
        dummy.rotation.z += data.rotationSpeed.z;

        const scale = 0.8 + Math.sin(elapsedTime * 3 + data.phase) * 0.4;
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        instancedParticlesBlue.setMatrixAt(i, dummy.matrix);
      });
      instancedParticlesBlue.instanceMatrix.needsUpdate = true;

      // Update particles magenta con rotación
      particlesDataMagenta.forEach((data, i) => {
        if (data.isDispersing) {
          data.position.add(data.disperseVelocity);
          data.disperseVelocity.multiplyScalar(0.94);

          const returnForce = new THREE.Vector3()
            .subVectors(data.originalPosition, data.position)
            .multiplyScalar(0.03);
          data.position.add(returnForce);

          if (data.position.distanceTo(data.originalPosition) < 0.1) {
            data.isDispersing = false;
            data.disperseVelocity.set(0, 0, 0);
          }
        } else {
          data.position.add(data.velocity);

          if (Math.abs(data.position.x) > 7) data.velocity.x *= -1;
          if (Math.abs(data.position.y) > 7) data.velocity.y *= -1;
          if (Math.abs(data.position.z) > 7) data.velocity.z *= -1;
        }

        const oscillation = Math.sin(elapsedTime * 2 + data.phase) * 0.1;
        dummy.position.copy(data.position);
        dummy.position.y += oscillation;

        // Rotación de cubos
        dummy.rotation.x += data.rotationSpeed.x;
        dummy.rotation.y += data.rotationSpeed.y;
        dummy.rotation.z += data.rotationSpeed.z;

        const scale = 0.8 + Math.sin(elapsedTime * 3 + data.phase) * 0.4;
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        instancedParticlesMagenta.setMatrixAt(i, dummy.matrix);
      });
      instancedParticlesMagenta.instanceMatrix.needsUpdate = true;

      // Floating cubes
      floatingCubes.forEach((item, i) => {
        const angle =
          elapsedTime * item.speed + (i / floatingCubes.length) * Math.PI * 2;
        item.radius = item.baseRadius + mouseDistance * 0.6;

        item.mesh.position.x = Math.cos(angle) * item.radius;
        item.mesh.position.z = Math.sin(angle) * item.radius;
        item.mesh.position.y = item.baseY + Math.sin(elapsedTime * 2 + i) * 0.6;

        item.mesh.rotation.x += item.rotationSpeed.x;
        item.mesh.rotation.y += item.rotationSpeed.y;
        item.mesh.rotation.z += item.rotationSpeed.z;
      });

      // Camera parallax
      camera.position.x = mouseRef.current.x * 1.2;
      camera.position.y = mouseRef.current.y * 1.2;
      camera.lookAt(scene.position);

      // Animated lights
      pointLight1.intensity = 2 + Math.sin(elapsedTime * 2) * 0.5;
      pointLight2.intensity = 1.5 + Math.cos(elapsedTime * 1.5) * 0.3;

      renderer.render(scene, camera);
    };

    console.log("CloudSceneThree: Starting animation loop...");
    animate();

    // ==================== RESIZE HANDLER ====================
    const handleResize = () => {
      if (!containerRef.current) return;

      camera.aspect =
        containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(
        containerRef.current.clientWidth,
        containerRef.current.clientHeight
      );
    };

    window.addEventListener("resize", handleResize);

    // ==================== CLEANUP ====================
    return () => {
      window.removeEventListener("resize", handleResize);
      if (containerRef.current) {
        containerRef.current.removeEventListener("mousemove", handleMouseMove);
      }

      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }

      if (containerRef.current && rendererRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement);
      }

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });

      Object.values(sharedGeometries).forEach((geo) => geo.dispose());
      Object.values(sharedMaterials).forEach((mat) => mat.dispose());

      renderer.dispose();
    };
  }, [sharedGeometries, sharedMaterials]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full absolute inset-0"
      style={{
        cursor: "pointer",
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden"
      }}
    />
  );
};
