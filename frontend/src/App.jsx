import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DomXssDemo from "./pages/DomXssDemo";
import StoredXssDemo from "./pages/StoredXssDemo";

function App() {
  // set up the website pages
  return (
    <BrowserRouter>
      <Routes>
        {/* display the homepage */}
        <Route path="/" element={<Home />} />

        {/* display the homepage with the login box */}
        <Route path="/login" element={<Home />} />

        {/* display the homepage with the registration box */}
        <Route path="/register" element={<Home />} />

        {/* display the dom xss test page */}
        <Route path="/dom-xss-demo" element={<DomXssDemo />} />

        {/* display the stored xss test page */}
        <Route path="/stored-xss-demo" element={<StoredXssDemo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
