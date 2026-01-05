import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, RefreshCcw, X, Download } from 'lucide-react';
import './App.css';

function App() {
  const webcamRef = useRef(null);
  const [facingMode, setFacingMode] = useState("user");
  const [imgSrc, setImgSrc] = useState(null);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImgSrc(imageSrc);
  }, [webcamRef]);

  const toggleCamera = () => {
    setFacingMode((prev) => (prev === "user" ? "environment" : "user"));
  };

  const retake = () => {
    setImgSrc(null);
  };

  const download = () => {
    if (imgSrc) {
      const a = document.createElement("a");
      a.href = imgSrc;
      a.download = "capture.jpg";
      a.click();
    }
  };

  const videoConstraints = {
    facingMode: facingMode
  };

  return (
    <div className="container">
      {imgSrc ? (
        <div className="preview-container">
          <img src={imgSrc} alt="captured" className="captured-image" />
          <div className="controls">
             <button onClick={retake} className="btn btn-secondary">
              <X size={24} />
              <span>Retake</span>
            </button>
            <button onClick={download} className="btn btn-primary">
              <Download size={24} />
              <span>Save</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="camera-container">
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={videoConstraints}
            className="webcam-view"
            mirrored={facingMode === "user"} 
          />
          <div className="overlay-controls">
            <button onClick={toggleCamera} className="icon-btn" title="Switch Camera">
              <RefreshCcw size={28} />
            </button>
            
            <button onClick={capture} className="capture-btn">
              <div className="capture-inner" />
            </button>
            
            <div className="spacer"></div> 
            {/* Added spacer to balance the flex layout or add gallery button later */}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
