import { Center } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import FinalModel from "./FinalModel";
import "../styles/globals.scss";
import BackgroundAnimator from "./BackgroundAnimator";

export default function CanvasModel() {
  return (
    <Canvas
      shadows={true}
      className="canvas"
      style={{height: "70vh", marginBottom: 0 }}
    >
      <hemisphereLight args={["#CB9FCD", "#3529A9", 4]} />
      <pointLight
        intensity={12}
        castShadow={true}
        color={"yellow"}
        position={[-6, 5, 0]}
      />
      <pointLight
        scale={[5, 5, 5]}
        intensity={8}
        castShadow={true}
        color={"lightBlue"}
        position={[3, 1, 0]}
      />
      <ambientLight intensity={0.4} />
      <pointLight
        intensity={12}
        castShadow={true}
        color={"yellow"}
        position={[6, 5, 0]}
      />
      {/*night light*/}
     <BackgroundAnimator />
      <directionalLight
        intensity={4}
        color={"#C097BD20"}
        position={[2, 5, 0]}
      />
      <Suspense fallback={null}>
        <Center>
          <FinalModel/>
        </Center>
      </Suspense>
    </Canvas>
  );
}
