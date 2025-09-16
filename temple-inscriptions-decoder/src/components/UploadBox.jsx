import React, { useState } from "react";

const UploadBox = () => {
  const [preview, setPreview] = useState(null);

  // Handle file upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  // Handle camera capture
  const handleCamera = () => {
    document.getElementById("cameraInput").click();
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 flex flex-col items-center">
      <h2 className="text-xl font-semibold mb-4">Upload Image / Use Camera</h2>

      {/* Upload Button */}
      <input
        type="file"
        accept="image/*"
        id="fileInput"
        className="hidden"
        onChange={handleFileChange}
      />
      <button
        className="px-4 py-2 mb-4 bg-orange-500 text-white rounded hover:bg-orange-600"
        onClick={() => document.getElementById("fileInput").click()}
      >
        Choose File
      </button>

      {/* Camera Button */}
      <input
        type="file"
        accept="image/*"
        capture="environment"
        id="cameraInput"
        className="hidden"
        onChange={handleFileChange}
      />
      <button
        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        onClick={handleCamera}
      >
        Use Camera
      </button>

      {/* Preview */}
      {preview && (
        <div className="mt-6">
          <p className="text-gray-600 mb-2">Preview:</p>
          <img
            src={preview}
            alt="Preview"
            className="w-64 h-auto rounded border"
          />
        </div>
      )}
    </div>
  );
};

export default UploadBox;
