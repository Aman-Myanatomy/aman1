import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function PageA() {
  return (
    <div>
      <h1>Sandbox Pro - Page A</h1>
      <h2>Your Personalised Coding Environment</h2>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/a" element={<PageA />} />
        <Route path="/" element={<div>Home Page</div>} />
      </Routes>
    </Router>
  );
}