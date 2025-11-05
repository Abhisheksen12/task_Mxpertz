import React, { useState, useEffect } from "react";
import API from "../api/axiosConfig";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");

  // Fetch all appointments
  const fetchAppointments = async () => {
    try {
      const res = await API.get("/appointments");
      setAppointments(res.data);
    } catch (err) {
      console.error("Failed to fetch appointments:", err.response?.data || err.message);
    }
  };

  // Fetch all doctors
  const fetchDoctors = async () => {
    try {
      const res = await API.get("/users/doctors"); // backend endpoint to get doctors
      setDoctors(res.data);
    } catch (err) {
      console.error("Failed to fetch doctors:", err.response?.data || err.message);
    }
  };

  // Book appointment
  const bookAppointment = async (e) => {
    e.preventDefault();
    if (!doctorId || !date) {
      alert("Please select a doctor and date.");
      return;
    }

    try {
      await API.post("/appointments/book", { doctorId, date });
      setDoctorId("");
      setDate("");
      fetchAppointments();
    } catch (err) {
      console.error("Failed to book appointment:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  // Cancel appointment
  const cancelAppointment = async (id) => {
    try {
      await API.put(`/appointments/cancel/${id}`);
      fetchAppointments();
    } catch (err) {
      console.error("Failed to cancel appointment:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Appointments</h2>

      <form onSubmit={bookAppointment}>
        <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
          <option value="">Select Doctor</option>
          {doctors.map((doc) => (
            <option key={doc._id} value={doc._id}>
              {doc.name} ({doc.email})
            </option>
          ))}
        </select>
        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button type="submit">Book</button>
      </form>

      <h3>All Appointments</h3>
      <ul>
        {appointments.map((a) => (
          <li key={a._id}>
            Doctor: {a.doctor?.name} | Patient: {a.patient?.name} | Date:{" "}
            {new Date(a.date).toLocaleString()} | Status: {a.status}
            {a.status === "booked" && (
              <button onClick={() => cancelAppointment(a._id)}>Cancel</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Appointments;
