import React, { useState, useEffect } from "react";
import "./Doctor.css";
import { auth, db } from "../firebase-config";
import { signOut } from "firebase/auth";
import { collection, onSnapshot, updateDoc, doc } from "firebase/firestore";

const Doctor = () => {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [prescription, setPrescription] = useState("");

  const handleLogout = () => {
    signOut(auth);
    window.location.href = "/";
  };

  // ==================== REAL-TIME LIST ====================
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "patients"), (snapshot) => {
      const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setPatients(list);
    });
    return () => unsub();
  }, []);

  // ==================== SAVE PRESCRIPTION ====================
  const handleSavePrescription = async () => {
    if (!selectedPatient || !prescription) return alert("Fill all fields");

    const patient = patients.find((p) => p.id === selectedPatient);
    const oldPrescriptions = patient.prescriptions || []; // fallback empty array

    const ref = doc(db, "patients", selectedPatient);

    await updateDoc(ref, {
      prescriptions: [
        { text: prescription, date: new Date().toISOString() },
        ...oldPrescriptions,
      ],
    });

    alert("Prescription Added");
    setPrescription("");
  };

  return (
    <div className="doctor-container">
      <header className="topbar">
        <h1>Doctor Dashboard</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <main className="container">
        <section className="card">
          <h2>Patients List</h2>
          <div id="patients-list">
            {patients.map((p) => (
              <div key={p.id} className="patient-card">
                <strong>{p.name}</strong> — Token: {p.token}
                {/* PRESCRIPTIONS LIST */}
                <div>
                  {p.prescriptions?.length > 0 ? (
                    p.prescriptions.map((pr, i) => (
                      <p key={i} className="presc-item">
                        📝 {pr.text}
                      </p>
                    ))
                  ) : (
                    <p>No prescriptions yet</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <h2>Add Prescription</h2>
          <select
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
          >
            <option value="">Select patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — Token: {p.token}
              </option>
            ))}
          </select>

          <textarea
            value={prescription}
            onChange={(e) => setPrescription(e.target.value)}
            placeholder="Write prescription"
          />

          <button onClick={handleSavePrescription}>Save Prescription</button>
        </section>
      </main>
    </div>
  );
};

export default Doctor;
