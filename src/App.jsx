import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function Model() {
  const { scene } = useGLTF("/model.glb");
  const ref = useRef();

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.004;
    }
  });

  return (
    <group position={[0, -0.4, 0]}>
      <primitive ref={ref} object={scene} scale={1.25} />
    </group>
  );
}

const App = () => {
  return (
    <div className="page">

      {/* HERO */}
      <section className="hero">

        {/* LEFT CONTENT */}
        <div className="left">
          <h1>KAZOMA INDUSTRIES</h1>
          <h2>Innovative 3D Product Showcase</h2>
          <p>
            We build modern, high-quality products with cutting-edge technology.
          </p>
        </div>

        {/* 3D FLOATING MODEL */}
        <div className="floating-model">
          <Canvas
            camera={{ position: [0, 1.2, 7], fov: 50 }}
            style={{ background: "transparent" }}
          >
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 5, 5]} intensity={1.2} />
            <Model />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              rotateSpeed={0.6}
            />
          </Canvas>
        </div>

      </section>

      {/* SECOND SECTION */}
      <section className="second">
        <h2>Experience Products in 3D</h2>
        <p>
          Rotate, explore, and visualize products in real-time using immersive
          3D technology.
        </p>
      </section>

    </div>
  );
};

export default App;
