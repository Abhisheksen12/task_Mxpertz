const Appointment = require("../models/Appointment");
const User = require("../models/User");

exports.bookAppointment = async (req, res) => {
  const { doctorId, date } = req.body;
  const patientId = req.user._id;

  if (!doctorId || !date) {
    return res.status(400).json({ message: "Doctor and date are required" });
  }

  try {
    const doctor = await User.findOne({ _id: doctorId, role: "Doctor" });
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const appointmentDate = new Date(date);
    if (appointmentDate < new Date()) {
      return res.status(400).json({ message: "Appointment date must be in the future" });
    }
    const existingAppointment = await Appointment.findOne({
      patient: patientId,
      date: appointmentDate,
      status: "Booked"
    });
    if (existingAppointment) {
      return res.status(400).json({ message: "You already have an appointment at this time" });
    }

    const appointment = await Appointment.create({
      patient: patientId,
      doctor: doctorId,
      date: appointmentDate,
      status: "Booked"
    });

    return res.status(201).json(appointment);
  } catch (error) {
    return  res.status(500).json({ message: error.message });
   
  }
};

exports.cancelAppointment = async (req, res) => {
  const appointmentId = req.params.id;
  const userId = req.user._id;

  try {
    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }
    if (!appointment.patient.equals(userId) && !appointment.doctor.equals(userId)) {
      return res.status(403).json({ message: "Not authorized to cancel this appointment" });
    }

    appointment.status = "Cancelled";
    await appointment.save();

    res.json({ message: "Appointment cancelled successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAppointments = async (req, res) => {
  const userId = req.user._id;

  try {
    const appointments = await Appointment.find({
      $or: [{ patient: userId }, { doctor: userId }],
      status: "Booked"
    })
      .populate("patient", "name email role")
      .populate("doctor", "name email role");

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
