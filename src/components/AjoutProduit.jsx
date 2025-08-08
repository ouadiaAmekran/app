import React, { useState } from 'react';
import './AjoutProduit.css';

function AjoutProduit() {
  const [formData, setFormData] = useState({
    nom: '',
    sku: '',
    barcode_type: 'Code 128 (C128)',
    unite: 'Pieces (Pc(s))',
    marque: '',
    categorie: '',
    business_location: '',
    alert_quantity: '',
    manage_stock: true,
    description: '',
    enable_sr_no: false,
    product_image: null,
    brochure: null,
    not_for_selling: false,
    weight: '',
    preparation_time: '',
    tax: '',
    selling_price_tax_type: 'Exclusive',
    product_type: 'Single',
    purchase_price_exc_tax: '',
    purchase_price_inc_tax: '',
    margin_percent: '',
    selling_price: '',
    image: null
  });

  const [submitType, setSubmitType] = useState("simple");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (files.length === 0) return;
    const file = files[0];

    if (file.size > 5 * 1024 * 1024) {
      alert("Le fichier dépasse 5MB !");
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: file
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      for (const key in formData) {
        data.append(key, formData[key]);
      }

      const response = await fetch('http://localhost:8000/api/produits', {
        method: 'POST',
        body: data
      });

      if (response.ok) {
        const resData = await response.json();
        alert('Produit ajouté avec succès');

        if (submitType === "addAnother") {
          // Réinitialise le formulaire
          setFormData({
            nom: '',
            sku: '',
            barcode_type: 'Code 128 (C128)',
            unite: 'Pieces (Pc(s))',
            marque: '',
            categorie: '',
            business_location: '',
            alert_quantity: '',
            manage_stock: true,
            description: '',
            enable_sr_no: false,
            product_image: null,
            brochure: null,
            not_for_selling: false,
            weight: '',
            preparation_time: '',
            tax: '',
            selling_price_tax_type: 'Exclusive',
            product_type: 'Single',
            purchase_price_exc_tax: '',
            purchase_price_inc_tax: '',
            margin_percent: '',
            selling_price: '',
            image: null
          });
        } else if (submitType === "withStock") {
          // Redirige vers une page d'ouverture de stock
          window.location.href = "/produits/opening-stock";
        }

      } else {
        const error = await response.json();
        alert("Erreur lors de l'ajout du produit");
        console.error(error);
      }
    } catch (err) {
      console.error("Erreur réseau :", err);
    }
  };
  return (
    <div className="ajout-produit-container">
      <h2>Add new product</h2>
      <form className="product-form" onSubmit={handleSubmit}>
        {/* Carte 1 : Informations de base */}
        <div className="form-card">
          <h3>Basic Information</h3>
          <div className="form-row">
            <div>
              <label>Product Name:*</label>
              <input type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder="Product Name" required />
            </div>
            <div>
              <label>SKU:</label>
              <input type="text" name="sku" value={formData.sku} onChange={handleChange} placeholder="SKU" />
            </div>
            <div>
              <label>Barcode Type:*</label>
              <select name="barcode_type" value={formData.barcode_type} onChange={handleChange} required>
                <option value="Code 128 (C128)">Code 128 (C128)</option>
                <option value="EAN 13">EAN 13</option>
                <option value="UPC">UPC</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div>
              <label>Unit:*</label>
              <select name="unite" value={formData.unite} onChange={handleChange} required>
                <option value="Pieces (Pc(s))">Pieces (Pc(s))</option>
                <option value="Kilograms (Kg)">Kilograms (Kg)</option>
                <option value="Liters (L)">Liters (L)</option>
              </select>
            </div>
            <div>
              <label>Brand:</label>
              <select name="marque" value={formData.marque} onChange={handleChange}>
                <option value="">--Select Brand--</option>
                <option value="Brand A">Brand A</option>
                <option value="Brand B">Brand B</option>
              </select>
            </div>
            <div>
              <label>Category:</label>
              <select name="categorie" value={formData.categorie} onChange={handleChange}>
                <option value="">--Select Category--</option>
                <option value="Cat 1">Cat 1</option>
                <option value="Cat 2">Cat 2</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div>
              <label>Business Locations:</label>
              <input type="text" name="business_location" value={formData.business_location} onChange={handleChange} />
            </div>
            <div>
              <label>Alert Quantity:</label>
              <input type="number" name="alert_quantity" value={formData.alert_quantity} onChange={handleChange} placeholder="Alert quantity" />
            </div>
            <div className="checkbox-field">
              <label>
                <input type="checkbox" name="manage_stock" checked={formData.manage_stock} onChange={handleChange} />
                Manage Stock?
              </label>
              <small>Enable stock management at product level</small>
            </div>
          </div>
        </div>

        {/* Carte 2 : Détails du produit */}
        <div className="form-card">
          <h3>Product Details</h3>
          <div className="form-row">
            <div className="full-width">
              <label>Product Description:</label>
              <textarea rows="4" name="description" value={formData.description} onChange={handleChange} placeholder="Enter description..." />
            </div>
          </div>

          <div className="checkbox-field">
            <label>
              <input type="checkbox" name="enable_sr_no" checked={formData.enable_sr_no} onChange={handleChange} />
              Enable Product description, IMEI or Serial Number
            </label>
          </div>

          <div className="form-row">
            <div>
              <label>Product image:</label>
              <input type="file" name="product_image" accept="image/*" onChange={handleFileChange} />
              <small>Max File size: 5MB<br />Aspect ratio should be 1:1</small>
            </div>
            <div>
              <label>Product brochure:</label>
              <div className="file-upload-container">
                <input type="file" id="product-brochure" name="brochure" accept=".pdf,.csv,.zip,.doc,.docx,.jpeg,.jpg,.png" style={{ display: 'none' }} onChange={handleFileChange} />
                <label htmlFor="product-brochure" className="file-upload-label">Choisir un fichier</label>
                <span className="file-status">Aucun fichier n'a été sélectionné</span>
              </div>
              <small>Max File size: 5MB<br />Allowed File: .pdf, .csv, .zip, .doc, .docx, .jpeg, .jpg, .png</small>
            </div>
          </div>
        </div>

        {/* Carte 3 : Paramètres avancés */}
        <div className="form-card">
          <h3>Advanced Settings</h3>

          <div className="checkbox-field">
            <label>
              <input type="checkbox" name="not_for_selling" checked={formData.not_for_selling} onChange={handleChange} />
              Not for selling
            </label>
            <span className="info-icon" title="If selected, this product will not be available for sale.">ℹ️</span>
          </div>

          <div className="form-row">
            <div>
              <label>Weight:</label>
              <input type="text" name="weight" value={formData.weight} onChange={handleChange} placeholder="Weight" />
            </div>
            <div>
              <label>Preparation time (minutes):</label>
              <input type="number" name="preparation_time" value={formData.preparation_time} onChange={handleChange} placeholder="Preparation time" />
            </div>
          </div>
        </div>

        {/* Carte 4 : Prix et fiscalité */}
        <div className="form-card">
          <h3>Pricing & Tax Settings</h3>

          <div className="form-row">
            <div>
              <label>Applicable Tax:</label>
              <select name="tax" value={formData.tax} onChange={handleChange}>
                <option value="">None</option>
                <option value="VAT 5%">VAT 5%</option>
                <option value="VAT 10%">VAT 10%</option>
              </select>
            </div>
            <div>
              <label>Selling Price Tax Type:*</label>
              <select name="selling_price_tax_type" value={formData.selling_price_tax_type} onChange={handleChange}>
                <option value="Exclusive">Exclusive</option>
                <option value="Inclusive">Inclusive</option>
              </select>
            </div>
            <div>
              <label>Product Type:* <span title="Choose between single, variable, etc.">ℹ️</span></label>
              <select name="product_type" value={formData.product_type} onChange={handleChange}>
                <option value="Single">Single</option>
                <option value="Variable">Variable</option>
              </select>
            </div>
          </div>

          <div className="price-table">
            <div className="table-header">
              <div>Default Purchase Price</div>
              <div>x Margin(%) <span title="Used to calculate selling price from purchase price.">ℹ️</span></div>
              <div>Default Selling Price</div>
              <div>Product image</div>
            </div>

            <div className="table-row">
              <div>
                <input type="number" name="purchase_price_exc_tax" placeholder="Exc. tax" value={formData.purchase_price_exc_tax} onChange={handleChange} />
                <input type="number" name="purchase_price_inc_tax" placeholder="Inc. tax" value={formData.purchase_price_inc_tax} onChange={handleChange} />
              </div>
              <div>
                <input type="number" name="margin_percent" placeholder="0.00" value={formData.margin_percent} onChange={handleChange} />
              </div>
              <div>
                <input type="number" name="selling_price" placeholder="Selling Price" value={formData.selling_price} onChange={handleChange} />
              </div>
              <div>
                <input type="file" name="image" accept="image/*" onChange={handleFileChange} />
                <small>Max File size: 5MB<br />Aspect ratio should be 1:1</small>
              </div>
            </div>
          </div>
        </div>

       {/* Boutons de soumission */}
        <div className="form-buttons">
          <button
            type="submit"
            className="btn btn-purple"
            onClick={() => setSubmitType("withStock")}
          >
            Save & Add Opening Stock
          </button>
          <button
            type="submit"
            className="btn btn-pink"
            onClick={() => setSubmitType("addAnother")}
          >
            Save And Add Another
          </button>
          <button
            type="submit"
            className="btn btn-blue"
            onClick={() => setSubmitType("simple")}
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

export default AjoutProduit;
