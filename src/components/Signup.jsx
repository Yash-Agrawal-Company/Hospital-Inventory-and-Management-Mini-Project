import React, { useState } from "react";
import "./signup.css";
import { auth, db } from "../firebase-config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [role, setRole] = useState("receptionist");
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!name || !email || !pass) return alert("All fields required!");

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      const uid = cred.user.uid;

      await setDoc(doc(db, "users", uid), {
        name,
        email,
        role,
        createdAt: serverTimestamp(),
      });

      alert("Signup successful!");

      // Redirect based on role
      if (role === "doctor") navigate("/doctor");
      else navigate("/receptionist");

    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h1>Hospital DocBook</h1>
        <div className="form">
          <h2>Sign Up</h2>
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="receptionist">Receptionist</option>
            <option value="doctor">Doctor</option>
          </select>

          <button onClick={handleSignup}>Sign Up</button>
        </div>
      </div>
    </div>
  );
};

export default Signup;
