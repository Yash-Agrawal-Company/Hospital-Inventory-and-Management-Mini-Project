import { BrowserRouter, Routes, Route } from "react-router-dom";
import Doctor from "./components/Doctor";
import Login from "./components/Login";
import Receptionist from "./components/Receptionist";
import Signup from "./components/Signup";
import PrivateRoute from "./PrivateRoute";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/doctor" element={<Doctor />} />
        <Route path="/receptionist" element={<Receptionist />} />
        <Route path="/doctor" element={<PrivateRoute><Doctor /></PrivateRoute>} />
<Route path="/receptionist" element={<PrivateRoute><Receptionist /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
