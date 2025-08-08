import React, { useState } from 'react';
import './ImportProducts.css';

function ImportProducts() {
  const [fileName, setFileName] = useState("Aucun fichier n’a été sélectionné");

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName("Aucun fichier n’a été sélectionné");
    }
  };

  return (
    <div className="import-products-container">
      <h1 className="page-title">Import Products</h1>

      <div className="card">
        <label className="label-title">File To Import:</label>
        <input type="file" onChange={handleFileChange} />
        <span className="file-name">{fileName}</span>
        <button className="submit-button">Submit</button>

        <button className="template-button">
          <span className="download-icon">⬇</span> Download template file
        </button>
      </div>

      <div className="instructions-box">
        <h2>Instructions</h2>
        <p><strong>Follow the instructions carefully before importing the file.</strong></p>
        <p>The columns of the file should be in the following order.</p>

        <table className="instruction-table">
          <thead>
            <tr>
              <th>Column Number</th>
              <th>Column Name</th>
              <th>Instruction</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Product Name <span className="required">(Required)</span></td>
              <td>Name of the product</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Brand <span className="optional">(Optional)</span></td>
              <td>Name of the brand<br /><small>(If not found, new brand with the given name will be created)</small></td>
            </tr>
            <tr>
              <td>3</td>
              <td>Unit <span className="required">(Required)</span></td>
              <td>Name of the unit</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ImportProducts;
