import React, { useEffect, useState, useContext } from "react";
import API from "../api/axiosConfig";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      if (user.role === "doctor") {
        const res = await API.get("/users/patients");
        setPatients(res.data);
      } else {
        const res = await API.get("/users/doctors");
        setDoctors(res.data);
      }
    };
    fetchData();
  }, [user]);

  if (!user) return <h3>Please login first</h3>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>Welcome, {user.name} ({user.role})</h2>
      {user.role === "doctor" ? (
        <>
          <h3>Patients List</h3>
          <ul>{patients.map(p => <li key={p._id}>{p.name} ({p.email})</li>)}</ul>
        </>
      ) : (
        <>
          <h3>Available Doctors</h3>
          <ul>{doctors.map(d => <li key={d._id}>{d.name} ({d.email})</li>)}</ul>
        </>
      )}
    </div>
  );
};

export default Dashboard;
