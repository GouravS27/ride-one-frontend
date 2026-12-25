import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";

import RideOne from "./pages/RideOne";

function App() {
  return (
    <Provider store={store}>
      <Routes>
        <Route path="/*" element={<RideOne />} />
      </Routes>
    </Provider>
  );
}

export default App;
