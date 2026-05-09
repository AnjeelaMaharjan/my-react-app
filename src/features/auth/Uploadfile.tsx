import React, { useRef, useState } from "react";
// import file from ".././assets/images/upload-file.png";
import file from "../../assets/images/upload-file.png";


const FileUploadButton = () => {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files ? event.target.files[0] : null;
        if (file) {
            setSelectedFile(file);
        }
    };

    // Trigger file input dialog
    const handleFileClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click(); // Open the file picker dialog
        }
    };

    // Simulate file upload
    const handleFileUpload = () => {
        if (selectedFile) {
            console.log("Uploading file: ", selectedFile.name);
            // Simulating upload completion:
            alert(`File ${selectedFile.name} uploaded successfully!`);
        } else {
            alert("No file selected!");
        }
    };

    return (
        <div className="uploadfile-class">
            <h2>File Upload</h2>
            <div  className="upload-button" onClick={handleFileClick}>
            <h4  >file button</h4>
            <img className="upload-icon" src={file} alt ="upload"  />
         
            </div>
           
            <input className="uploadfile-input" ref={fileInputRef} type="file" style={{ display: "none" }}  onChange={handleFileChange}
            />

            {selectedFile && (
                <div>
                    <h3>Selected File:</h3>
                    <p>Name: {selectedFile.name}</p>
                    <p>Size: {selectedFile.size} bytes</p>
                    <p>Type: {selectedFile.type}</p>
                </div>
            )}
            <button onClick={handleFileUpload} disabled={!selectedFile}>
                Upload File
            </button>
        </div>
    );
};

export default FileUploadButton;
