import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import AjoutProduit from './components/AjoutProduit';
import ProduitsList from './components/ProduitsList';
import Dashboard from './components/Dashboard';
import Topbar from './components/Topbar';
import UpdatePrice from './components/UpdatePrice';
import ImportProducts from './components/ImportProducts';
function App() {
  return (
    <Router>
      <Topbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add-product" element={<AjoutProduit />} />
        <Route path="/Update-Price" element={< UpdatePrice/>} />
          <Route path="/Import-Products" element={< ImportProducts/>} />
      </Routes>
    </Router>
  );
}

export default App;
