import { useState } from "react";
import { auth, db } from "../firebase-config";
import "./login.css";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !pass) {
      setStatus("Please enter email and password.");
      return;
    }

    try {
      const cred = await signInWithEmailAndPassword(auth, email, pass);
      const uid = cred.user.uid;

      const userDoc = await getDoc(doc(db, "users", uid));
      const role = userDoc.exists() ? userDoc.data().role : null;

      setStatus("Login successful. Redirecting...");

      setTimeout(() => {
        if (role === "doctor") navigate("/doctor");
        else if (role === "receptionist") navigate("/receptionist");
        else setStatus("Role not assigned. Please contact admin.");
      }, 500);

    } catch (e) {
      setStatus(e.message);
    }
  };

  return (
   <div className="login-container">
      <div className="login-card">
        <h1>Hospital Inventory and Management</h1>
        <div className="form">
          <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        <p style={{ marginTop: "10px" }}>
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>

        <div className="status">{status}</div>
      </div>
    </div>
    </div>
  );
}
