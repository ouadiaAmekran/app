import React, { useEffect, useState } from 'react';

function ProduitsList() {
  const [produits, setProduits] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/produits')
      .then(res => res.json())
      .then(data => setProduits(data));
  }, []);

  return (
    <div>
      <h2>Liste des produits</h2>
      <ul>
        {produits.map(produit => (
          <li key={produit.id}>
            {produit.nom} - {produit.prix} €
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProduitsList;