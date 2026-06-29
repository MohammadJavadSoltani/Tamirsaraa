import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Howl } from 'howler';

gsap.registerPlugin(ScrollTrigger);

export default function Hero3DScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#0d1f2d', 0.018);

    const camera = new THREE.PerspectiveCamera(42, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 1.8, 9);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    // use color space compatible with this Three.js version
    // @ts-ignore
    if ((renderer as any).outputColorSpace !== undefined) {
      // newer versions use SRGBColorSpace
      // @ts-ignore
      renderer.outputColorSpace = (THREE as any).SRGBColorSpace || (THREE as any).sRGBEncoding;
    } else if ((renderer as any).outputEncoding !== undefined) {
      // older fallback
      // @ts-ignore
      renderer.outputEncoding = (THREE as any).sRGBEncoding || (THREE as any).SRGBColorSpace;
    }
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight('#8ce8ff', 0.45);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight('#ffffff', 1.1);
    mainLight.position.set(5, 8, 5);
    scene.add(mainLight);

    const accentLight = new THREE.PointLight('#f8b55f', 1.2, 20);
    accentLight.position.set(-4, 2, 4);
    scene.add(accentLight);

    const ringMaterial = new THREE.MeshPhysicalMaterial({
      color: '#37d9ff',
      emissive: '#1b6f8e',
      metalness: 0.4,
      roughness: 0.18,
      clearcoat: 0.7,
      clearcoatRoughness: 0.1,
      reflectivity: 0.7,
      transmission: 0.2,
    });

    const ring = new THREE.Mesh(new THREE.TorusKnotGeometry(1.7, 0.4, 200, 32), ringMaterial);
    ring.position.set(-1.5, 0.5, 0);
    scene.add(ring);

    const prismMaterial = new THREE.MeshPhysicalMaterial({
      color: '#f8b55f',
      emissive: '#e78435',
      metalness: 0.2,
      roughness: 0.05,
      clearcoat: 0.9,
      clearcoatRoughness: 0.05,
      transmission: 0.25,
    });

    const prism = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 1), prismMaterial);
    prism.position.set(1.6, -0.3, 0.2);
    scene.add(prism);

    const particleMaterial = new THREE.PointsMaterial({ size: 0.08, color: '#84d2ff', transparent: true, opacity: 0.9 });
    const particleCount = 380;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.3) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const floorGeometry = new THREE.CircleGeometry(7.5, 64);
    const floorMaterial = new THREE.MeshStandardMaterial({ color: '#0f2b42', roughness: 0.8, metalness: 0.2, opacity: 0.8, transparent: true });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.3;
    scene.add(floor);

    let frameId = 0;
    const animate = () => {
      renderer.render(scene, camera);
      ring.rotation.y += 0.0045;
      ring.rotation.x += 0.0018;
      prism.rotation.y -= 0.0032;
      prism.rotation.x += 0.0022;
      particles.rotation.y += 0.0008;
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    const resizeHandler = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', resizeHandler);

    const sound = new Howl({
      src: ['https://assets.mixkit.co/music/preview/mixkit-cinematic-dream-245.mp3'],
      loop: true,
      volume: 0.14,
      html5: true,
      onplayerror() {
        sound.once('unlock', () => sound.play());
      },
    });

    const unlockAudio = () => {
      if (!sound.playing()) {
        sound.play().catch(() => {});
      }
    };
    document.body.addEventListener('pointerdown', unlockAudio, { once: true });
    document.body.addEventListener('keydown', unlockAudio, { once: true });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.9,
      },
    });

    timeline.to(camera.position, { z: 6, x: 1.6, y: 1.4, ease: 'none' }, 0);
    timeline.to(ring.scale, { x: 1.12, y: 1.12, z: 1.12, ease: 'power1.inOut' }, 0);
    timeline.to(prism.position, { x: 1.3, y: -0.1, ease: 'none' }, 0);
    timeline.to(scene.fog, { density: 0.033, ease: 'none' }, 0);

    return () => {
      window.removeEventListener('resize', resizeHandler);
      document.body.removeEventListener('pointerdown', unlockAudio);
      document.body.removeEventListener('keydown', unlockAudio);
      gsap.killTweensOf(camera.position);
      ScrollTrigger.getAll().forEach((t) => t.kill());
      sound.unload();
      cancelAnimationFrame(frameId);
      renderer.dispose();
      particleGeometry.dispose();
      ring.geometry.dispose();
      // dispose materials safely
      (ring.material as THREE.Material).dispose();
      prism.geometry.dispose();
      (prism.material as THREE.Material).dispose();
      floor.geometry.dispose();
      (floor.material as THREE.Material).dispose();
      scene.clear();
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 w-full h-full" />;
}
