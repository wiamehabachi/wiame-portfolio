import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

import WiAcademy from "./pages/projects/WiAcademy";

/*import StockAI from "./pages/projects/StockAI";

import AmazonManager from "./pages/projects/AmazonManager";

import KeywordAnalyzer from "./pages/projects/KeywordAnalyzer";*/

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/wiacademy"
          element={<WiAcademy />}
        />

    
      </Routes>
    </BrowserRouter>
  );
}

export default App;