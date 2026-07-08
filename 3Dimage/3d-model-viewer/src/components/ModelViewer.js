import React, { Suspense } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, Center, useGLTF } from "@react-three/drei";

import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader";

function GLTFModel({ url }) {
    const { scene } = useGLTF(url);

    return (
        <Center>
            <primitive object={scene} />
        </Center>
    );
}

function OBJModel({ url }) {
    const obj = useLoader(OBJLoader, url);

    return (
        <Center>
            <primitive object={obj} />
        </Center>
    );
}

function FBXModel({ url }) {
    const fbx = useLoader(FBXLoader, url);

    return (
        <Center>
            <primitive object={fbx} />
        </Center>
    );
}

function STLModel({ url }) {
    const geometry = useLoader(STLLoader, url);

    return (
        <Center>
            <mesh geometry={geometry}>
                <meshStandardMaterial />
            </mesh>
        </Center>
    );
}

function DynamicModel({ url, extension }) {
    switch (extension) {
        case "glb":
        case "gltf":
            return <GLTFModel url={url} />;

        case "obj":
            return <OBJModel url={url} />;

        case "fbx":
            return <FBXModel url={url} />;

        case "stl":
            return <STLModel url={url} />;

        default:
            return null;
    }
}

function ModelViewer({ modelUrl, extension }) {
    return (
        <div
            style={{
                width: "100%",
                height: "700px",
                border: "1px solid #ddd",
                marginTop: "20px",
            }}
        >
            <Canvas
                key={modelUrl}
                camera={{ position: [0, 2, 8], fov: 50 }}
            >
                <ambientLight intensity={2} />

                <directionalLight
                    position={[10, 10, 10]}
                    intensity={3}
                />

                <directionalLight
                    position={[-10, 10, -10]}
                    intensity={2}
                />

                <Suspense fallback={null}>
                    <DynamicModel
                        key={modelUrl}
                        url={modelUrl}
                        extension={extension}
                    />
                </Suspense>

                {/* <OrbitControls
          enableZoom
          enablePan
          enableRotate
        /> */}


                <OrbitControls
                    enableZoom={true}
                    enablePan={true}
                    enableRotate={true}
                    autoRotate={true}
                    autoRotateSpeed={5}
                />



            </Canvas>
        </div>
    );
}

export default ModelViewer;