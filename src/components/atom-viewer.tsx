"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { type ElementData } from '@/lib/types';

const AtomViewer: React.FC<{ element: ElementData }> = ({ element }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      currentMount.clientWidth / currentMount.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 15;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    currentMount.appendChild(renderer.domElement);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 5;
    controls.maxDistance = 30;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    const group = new THREE.Group();
    scene.add(group);

    // Nucleus
    const nucleusGroup = new THREE.Group();
    group.add(nucleusGroup);

    const protonGeometry = new THREE.SphereGeometry(0.3, 16, 16);
    const protonMaterial = new THREE.MeshStandardMaterial({
      color: '#0000FF', // Blue for protons
      roughness: 0.5,
      metalness: 0.2,
    });
    const neutronGeometry = new THREE.SphereGeometry(0.3, 16, 16);
    const neutronMaterial = new THREE.MeshStandardMaterial({
      color: '#FF0000', // Red for neutrons
      roughness: 0.5,
      metalness: 0.2,
    });

    const numProtons = element.atomicNumber;
    const mass = typeof element.atomicMass === 'string' 
      ? parseInt(element.atomicMass.replace(/[()]/g, '')) 
      : element.atomicMass;
    const numNeutrons = Math.round(mass) - numProtons;

    const nucleusRadius = 1;
    const particleRadius = nucleusRadius * Math.pow(numProtons + numNeutrons, 1/3) / 4;


    for (let i = 0; i < numProtons; i++) {
      const proton = new THREE.Mesh(protonGeometry, protonMaterial);
      const [x, y, z] = [(Math.random() - 0.5) * particleRadius, (Math.random() - 0.5) * particleRadius, (Math.random() - 0.5) * particleRadius];
      proton.position.set(x, y, z);
      nucleusGroup.add(proton);
    }
    for (let i = 0; i < numNeutrons; i++) {
      const neutron = new THREE.Mesh(neutronGeometry, neutronMaterial);
      const [x, y, z] = [(Math.random() - 0.5) * particleRadius, (Math.random() - 0.5) * particleRadius, (Math.random() - 0.5) * particleRadius];
      neutron.position.set(x, y, z);
      nucleusGroup.add(neutron);
    }


    // Electrons and Orbits
    const electronMaterial = new THREE.MeshStandardMaterial({
      color: '#FFFFFF', // Bright white for electrons
      emissive: '#FFFFFF',
      emissiveIntensity: 0.5,
      roughness: 0.3,
      metalness: 0.1,
    });
    const electrons: THREE.Mesh[] = [];

    element.electronShells.forEach((shellCount, shellIndex) => {
      const radius = 2.5 + shellIndex * 1.5;

      // Orbit path
      const orbitGeometry = new THREE.TorusGeometry(radius, 0.03, 16, 100);
      const orbitMaterial = new THREE.MeshBasicMaterial({ color: 'hsl(var(--border))' });
      const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
      orbit.rotation.x = Math.PI / 2;
      group.add(orbit);

      // Electrons in shell
      for (let i = 0; i < shellCount; i++) {
        const electronGeometry = new THREE.SphereGeometry(0.2, 16, 16);
        const electron = new THREE.Mesh(electronGeometry, electronMaterial);
        
        const angle = (i / shellCount) * Math.PI * 2;
        electron.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        
        group.add(electron);
        electrons.push(electron);
      }
    });

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Animate electrons
      let electronIndex = 0;
      element.electronShells.forEach((shellCount, shellIndex) => {
        const radius = 2.5 + shellIndex * 1.5;
        const speed = 0.01 - shellIndex * 0.002;
        
        for (let i = 0; i < shellCount; i++) {
          const electron = electrons[electronIndex++];
          if (electron) {
            const time = Date.now() * speed;
            const initialAngle = (i / shellCount) * Math.PI * 2;
            electron.position.x = Math.cos(time + initialAngle) * radius;
            electron.position.z = Math.sin(time + initialAngle) * radius;
          }
        }
      });
      group.rotation.y += 0.001;
      group.rotation.x += 0.0005;

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!currentMount) return;
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      currentMount.removeChild(renderer.domElement);
      renderer.dispose();
      // Dispose geometries and materials
      protonGeometry.dispose();
      protonMaterial.dispose();
      neutronGeometry.dispose();
      neutronMaterial.dispose();
      electronMaterial.dispose();
    };
  }, [element]);

  return <div ref={mountRef} className="w-full h-full" />;
};

export default AtomViewer;
