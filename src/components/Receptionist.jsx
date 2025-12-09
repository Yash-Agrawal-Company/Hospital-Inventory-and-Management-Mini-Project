import React, { useState, useEffect } from "react";
import "./receptionist.css";
import { auth, db } from "../firebase-config";
import { signOut } from "firebase/auth";
import { collection, addDoc, onSnapshot, updateDoc, doc } from "firebase/firestore";

const Receptionist = () => {
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [billAmount, setBillAmount] = useState("");
  const [billDesc, setBillDesc] = useState("");
  const [selectedPatient, setSelectedPatient] = useState("");

  const handleLogout = () => {
    signOut(auth);
    window.location.href = "/";
  };

  // ==================== REAL-TIME PATIENT LISTENER ====================
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "patients"), (snapshot) => {
      const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setPatients(list);
    });
    return () => unsub();
  }, []);

  // ==================== GENERATE TOKEN & SAVE PATIENT ====================
  const handleGenerateToken = async () => {
    if (!name || !age || !phone) return alert("Fill all fields");

    const token = "T" + Math.floor(Math.random() * 10000);

    await addDoc(collection(db, "patients"), {
      name,
      age,
      phone,
      token,
      bills: [],
      prescriptions: []
    });

    alert(`Token generated: ${token}`);

    setName("");
    setAge("");
    setPhone("");
  };

  // ==================== ADD BILL ====================
  const handleCreateBill = async () => {
      if (!selectedPatient || !billAmount || !billDesc)
        return alert("Fill all fields");

      const ref = doc(db, "patients", selectedPatient);
      
      await updateDoc(ref, {
        bills: [{ amount: billAmount, desc: billDesc, date: new Date() }, ...patients.find(p => p.id === selectedPatient).bills]
      });

      alert("Bill Added");
      setBillAmount("");
      setBillDesc("");
  };

  return (
    <div className="receptionist-container">
      <header className="topbar">
        <h1>Receptionist Dashboard</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <main className="container">
        {/* === Token & Registration === */}
        <section className="card">
          <h2>Generate Token & Register Patient</h2>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Patient name" />
          <input value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" type="number" />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" />
          <button onClick={handleGenerateToken}>Generate Token & Save</button>
        </section>

        {/* === Billing Section === */}
        <section className="card">
          <h2>Billing</h2>
          <select value={selectedPatient} onChange={(e) => setSelectedPatient(e.target.value)}>
            <option value="">Select patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>{p.name} — Token: {p.token}</option>
            ))}
          </select>

          <input value={billAmount} onChange={(e) => setBillAmount(e.target.value)} placeholder="Amount" type="number" />
          <input value={billDesc} onChange={(e) => setBillDesc(e.target.value)} placeholder="Description" />
          <button onClick={handleCreateBill}>Create Bill</button>
        </section>

        {/* === Patient History === */}
<section className="card">
  <h2>Patient History</h2>
  <div id="patients-list">
    {patients.map((p) => (
      <div key={p.id} className="history-card">
        <strong>{p.name}</strong> — Age {p.age} — Token {p.token} <br />
        📞 {p.phone}

        {/* === Bills === */}
        <h4>Bills:</h4>
        {p.bills?.length > 0 ? (
          p.bills.map((b, i) => (
            <p key={i}>💰 Rs. {b.amount} — {b.desc}</p>
          ))
        ) : (
          <p>No bills yet</p>
        )}

        {/* === Prescriptions === */}
        <h4>Prescriptions:</h4>
        {p.prescriptions?.length > 0 ? (
          p.prescriptions.map((pr, i) => (
            <p key={i}>📝 {pr.text}</p>
          ))
        ) : (
          <p>No prescriptions yet</p>
        )}
      </div>
    ))}
  </div>
</section>
      </main>
    </div>
  );
};

export default Receptionist;
