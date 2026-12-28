import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";

import RideOne from "./pages/RideOne";
import CaptainSocket from "./socket/CaptainSocket";
import RiderSocket from "./socket/RiderSocket";

function App() {
  return (
    <Provider store={store}>
      <>
        <CaptainSocket />
        <RiderSocket />
        <Routes>
          <Route path="/*" element={<RideOne />} />
        </Routes>
      </>
    </Provider>
  );
}

export default App;
