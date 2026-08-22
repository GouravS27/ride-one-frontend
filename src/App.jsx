import "./App.css";
import {  Routes, Route } from "react-router-dom";

import RideOne from "./pages/RideOne";

function App() {
  return (
      <Routes>
        <Route path="/*" element={<RideOne />} />
      </Routes>
  );
}

export default App;
