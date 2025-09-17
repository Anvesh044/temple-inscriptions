import React, { useState } from "react";

export default function UploadFile() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [ocrText, setOcrText] = useState("");
  const [detectedScript, setDetectedScript] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file); // Save file object
      setOcrText("");
      setDetectedScript("");
      setTranslatedText("");
    }
  };

  // Remove selected file
  const handleRemove = () => {
    setSelectedFile(null);
    setOcrText("");
    setDetectedScript("");
    setTranslatedText("");
  };

  // Upload image and get translation
  const handleUpload = async () => {
    if (!selectedFile) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch("http://localhost:8000/extract-translate", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setOcrText(data.ocr_text);
      setDetectedScript(data.detected_script);
      setTranslatedText(data.translated_text);
    } catch (error) {
      console.error("Error uploading image:", error);
      alert("Error uploading image. Check backend server.");
    }

    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ marginBottom: "20px" }}>Upload Tamil/Sanskrit Inscription Image</h2>

      {/* Custom styled upload button */}
      {!selectedFile && (
        <label
          htmlFor="fileUpload"
          style={{
            padding: "15px 30px",
            backgroundColor: "#4CAF50",
            color: "#fff",
            fontSize: "16px",
            borderRadius: "8px",
            cursor: "pointer",
            boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#45a049")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#4CAF50")}
        >
          Choose File
        </label>
      )}

      <input
        id="fileUpload"
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {/* Show selected file preview */}
      {selectedFile && (
        <div style={{ marginTop: "20px" }}>
          <h3>Selected Image:</h3>
          <img
            src={URL.createObjectURL(selectedFile)}
            alt="Selected"
            style={{ width: "400px", maxWidth: "90%", borderRadius: "8px", boxShadow: "0 4px 6px rgba(0,0,0,0.2)" }}
          />
          <div style={{ marginTop: "10px" }}>
            <button
              onClick={handleUpload}
              disabled={loading}
              style={{
                padding: "10px 20px",
                backgroundColor: "#4CAF50",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
                marginRight: "10px",
              }}
            >
              {loading ? "Translating..." : "Translate Image"}
            </button>
            <button
              onClick={handleRemove}
              style={{
                padding: "10px 20px",
                backgroundColor: "#f44336",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Remove
            </button>
          </div>

          {/* Show OCR and translation results */}
          {(ocrText || translatedText) && (
            <div style={{ marginTop: "20px", textAlign: "left", maxWidth: "600px", margin: "20px auto", backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
              {detectedScript && <p><b>Detected Script:</b> {detectedScript}</p>}
              {ocrText && <p><b>Extracted Text:</b> {ocrText}</p>}
              {translatedText && <p><b>Translated English:</b> {translatedText}</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
