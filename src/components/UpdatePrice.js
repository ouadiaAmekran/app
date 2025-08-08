import React, { useState } from 'react';
import './UpdatePrice.css';

function UpdatePrice() {
  const [fileName, setFileName] = useState("Aucun fichier n'a été sélectionné");

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName("Aucun fichier n'a été sélectionné");
    }
  };

  return (
    <div className="update-price-container">
      <h1 className="page-title">Update Price</h1>

      <div className="card">
        <h2 className="section-title">Import Export Product Price</h2>

        <div className="top-section">
          <button className="export-button">Export product prices</button>

          <div className="import-area">
            <label className="import-label">File To Import:</label>
            <input type="file" id="fileInput" onChange={handleFileChange} />
            <span className="file-name">{fileName}</span>
            <button className="submit-button">Submit</button>
          </div>
        </div>

        <div className="instructions">
          <p><strong>Instructions:</strong></p>
          <ul>
            <li>Export product prices by clicking on above button</li>
            <li>Make changes in product price including tax & selling price groups.</li>
            <li>Do not change any product name, sku & headers</li>
            <li>After making changes import the file</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default UpdatePrice;
