import React, { useState } from "react";
import ModelViewer from "./ModelViewer";

function UploadModel() {
  const [fileUrl, setFileUrl] = useState(null);
  const [extension, setExtension] = useState("");
  const [fileName, setFileName] = useState("");

  const handleUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const ext = file.name.split(".").pop().toLowerCase();

    setExtension(ext);
    setFileName(file.name);

    const url = URL.createObjectURL(file);

    setFileUrl(url);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upload 3D Model</h2>

      <input
        type="file"
        accept=".obj,.glb,.gltf,.fbx,.stl"
        onChange={handleUpload}
      />

      <p>
        <strong>Loaded File:</strong> {fileName}
      </p>

      {fileUrl && (
        <ModelViewer
          key={fileUrl}
          modelUrl={fileUrl}
          extension={extension}
        />
      )}
    </div>
  );
}

export default UploadModel;