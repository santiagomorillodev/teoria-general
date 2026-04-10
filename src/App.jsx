import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, MeshWobbleMaterial } from "@react-three/drei";
import { Box, Cylinder, Cone } from "@react-three/drei";
import "./App.css";

const GEOMETRY_DATA = {
  cubo: {
    component: Box,
    args: [1, 1, 1],
    info: { caras: 6, vertices: 8, aristas: 12 },
    label: "Cubo",
  },
  piramide: {
    component: Cone,
    args: [1, 1.5, 4],
    info: { caras: 5, vertices: 5, aristas: 8 },
    label: "Pirámide Cuadrangular",
  },
  hexagono: {
    component: Cylinder,
    args: [1, 1, 0.5, 6],
    info: { caras: 8, vertices: 12, aristas: 18 },
    label: "Prisma Hexagonal",
  },
  cilindro: {
    component: Cylinder,
    args: [1, 1, 1.5, 32],
    info: { caras: 3, vertices: 0, aristas: 2 },
    label: "Cilindro",
  },
};

function App() {
  const [figura, setFigura] = useState("cubo");
  const escala = 1.5;
  const color = "#4f46e5";

  const CurrentShape = GEOMETRY_DATA[figura].component;
  return (
    <div className="flex flex-col h-screen bg-blue-50 font-sans">
      <header className="p-4 bg-neutral-800 shadow-md flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600 italic">
          Mundo Geométrico 3D 🎨
        </h1>
        <div className="bg-yellow-500 p-2 rounded-lg">
          <p className="text-sm font-medium text-neutral-800">
            Estás viendo un: <strong>{GEOMETRY_DATA[figura].label}</strong>
          </p>
        </div>
      </header>

      <div className="flex flex-col flex-1 overflow-hidden sm:flex-row">
        <aside className="w-full sm:w-64 bg-neutral-700 p-6 shadow-inner flex flex-col gap-6">
          <section>
            <h2 className="font-bold mb-3 text-gray-700">
              1. Elige una figura
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(GEOMETRY_DATA).map((key) => (
                <button
                  key={key}
                  onClick={() => setFigura(key)}
                  className={`p-2 rounded-lg border-2 transition ${figura === key ? "border-blue-500 bg-blue-50" : "border-gray-200"}`}
                >
                  {GEOMETRY_DATA[key].label}
                </button>
              ))}
            </div>
          </section>

          <section className="mt-auto bg-yellow-50 p-4 rounded-xl border border-yellow-200">
            <h3 className="font-bold text-yellow-800 italic">
              ¿Sabías que...?
            </h3>
            <ul className="text-xs text-yellow-900 mt-2 space-y-1">
              <li>• Caras: {GEOMETRY_DATA[figura].info.caras}</li>
              <li>• Vértices: {GEOMETRY_DATA[figura].info.vertices}</li>
              <li>• Aristas: {GEOMETRY_DATA[figura].info.aristas}</li>
            </ul>
          </section>
        </aside>

        <main className="flex-1 relative bg-gray-900">
          <Canvas shadows camera={{ position: [0, 0, 5], fov: 50 }}>
            <Suspense fallback={null}>
              <Stage environment="city" intensity={0.6}>
                <CurrentShape
                  key={figura}
                  args={GEOMETRY_DATA[figura].args}
                  scale={escala}
                >
                  <MeshWobbleMaterial color={color} factor={0.1} speed={1} />
                </CurrentShape>
              </Stage>
            </Suspense>
            <OrbitControls makeDefault />
          </Canvas>
          <div className="absolute bottom-4 left-4 text-white text-sm bg-black/50 p-2 rounded">
            Usa el mouse para rotar la figura (360°)
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
