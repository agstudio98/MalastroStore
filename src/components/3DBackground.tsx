import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // 1. Configuración de Escena y Cámara
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#060713');
    scene.fog = new THREE.Fog('#060713', 15, 90);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 40;

    // 2. Renderizador
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // 3. Luces Dinámicas
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const light1 = new THREE.DirectionalLight(0xa855f7, 1.5); // Luz violeta
    light1.position.set(1, 1, 1);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x06b6d4, 1.2, 100); // Luz cyan
    light2.position.set(-20, 20, 10);
    scene.add(light2);

    const light3 = new THREE.PointLight(0xec4899, 1, 50); // Luz rosa
    light3.position.set(20, -20, 5);
    scene.add(light3);

    // 4. Geometrías y Materiales (Estilo Neon Glassmorphism)
    const geometries = [
      new THREE.IcosahedronGeometry(1.2, 0),
      new THREE.OctahedronGeometry(1.2, 0),
      new THREE.TorusGeometry(0.8, 0.25, 16, 32),
      new THREE.TetrahedronGeometry(1.2, 0),
    ];

    const materials = [
      // Violeta metálico
      new THREE.MeshStandardMaterial({ 
        color: 0x6366f1, 
        roughness: 0.15, 
        metalness: 0.9 
      }),
      // Wireframe violeta brillante
      new THREE.MeshBasicMaterial({ 
        color: 0xa855f7, 
        wireframe: true, 
        transparent: true, 
        opacity: 0.3 
      }),
      // Cyan cristalino
      new THREE.MeshPhysicalMaterial({ 
        color: 0x06b6d4, 
        roughness: 0.1, 
        metalness: 0.1, 
        transparent: true, 
        opacity: 0.5,
        transmission: 0.6,
        thickness: 0.5
      }),
    ];

    const particles: THREE.Mesh[] = [];
    const count = 60;

    for (let i = 0; i < count; i++) {
      const geo = geometries[Math.floor(Math.random() * geometries.length)];
      const mat = materials[Math.floor(Math.random() * materials.length)];
      const mesh = new THREE.Mesh(geo, mat);

      // Posicionamiento inicial disperso
      mesh.position.set(
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 60
      );

      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);

      const scale = Math.random() * 1.5 + 0.5;
      mesh.scale.set(scale, scale, scale);

      // Datos de movimiento (Velocidades incrementadas para que sea notorio)
      mesh.userData = {
        rotX: (Math.random() - 0.5) * 0.02,
        rotY: (Math.random() - 0.5) * 0.02,
        speedX: (Math.random() - 0.5) * 0.08,
        speedY: (Math.random() - 0.5) * 0.08,
        speedZ: (Math.random() - 0.5) * 0.05,
      };

      scene.add(mesh);
      particles.push(mesh);
    }

    // 5. Interacción Mouse (Parallax)
    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) / 100;
      mouseY = (e.clientY - window.innerHeight / 2) / 100;
    };
    window.addEventListener('mousemove', onMouseMove);

    // 6. Ciclo de Animación (Frame-Independent)
    let frameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = clock.getDelta() * 60; // Normalizado a 60fps

      // Movimiento de cámara suave (lerp)
      camera.position.x += (mouseX - camera.position.x) * 0.05 * delta;
      camera.position.y += (-mouseY - camera.position.y) * 0.05 * delta;
      camera.lookAt(scene.position);

      particles.forEach((p) => {
        // Rotación constante
        p.rotation.x += p.userData.rotX * delta;
        p.rotation.y += p.userData.rotY * delta;

        // Desplazamiento lineal
        p.position.x += p.userData.speedX * delta;
        p.position.y += p.userData.speedY * delta;
        p.position.z += p.userData.speedZ * delta;

        // Límites infinitos (si sale de la vista, vuelve por el otro lado)
        const limit = 50;
        if (p.position.x > limit) p.position.x = -limit;
        if (p.position.x < -limit) p.position.x = limit;
        if (p.position.y > limit) p.position.y = -limit;
        if (p.position.y < -limit) p.position.y = limit;
        if (p.position.z > 20) p.position.z = -40;
        if (p.position.z < -40) p.position.z = 20;
      });

      renderer.render(scene, camera);
    };

    animate();

    // Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // 7. Limpieza
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(frameId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      geometries.forEach(g => g.dispose());
      materials.forEach(m => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="three-canvas" 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none'
      }}
    />
  );
};

export default ThreeBackground;
