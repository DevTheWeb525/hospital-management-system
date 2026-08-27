import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function Appointments() {

    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();


    const fetchData = async () => {

        try {

            const [
                appointmentsResponse,
                patientsResponse,
                doctorsResponse
            ] = await Promise.all([
                api.get("/appointments/"),
                api.get("/patients/"),
                api.get("/doctors/")
            ]);

            setAppointments(
                appointmentsResponse.data
            );

            setPatients(
                patientsResponse.data
            );

            setDoctors(
                doctorsResponse.data
            );

        } catch (error) {

            console.error(
                "Failed to load appointment data:",
                error
            );

        } finally {

            setLoading(false);
        }
    };


    useEffect(() => {
        fetchData();
    }, []);


    const getPatientName = (patientId) => {

        const patient = patients.find(
            (item) =>
                item.patient_id === patientId
        );

        return patient
            ? patient.name
            : `Patient #${patientId}`;
    };


    const getDoctorName = (doctorId) => {

        const doctor = doctors.find(
            (item) =>
                item.doctor_id === doctorId
        );

        return doctor
            ? `Dr. ${doctor.name}`
            : `Doctor #${doctorId}`;
    };


    const getStatusClass = (status) => {

        if (status === "SCHEDULED") {
            return "status-scheduled";
        }

        if (status === "COMPLETED") {
            return "status-completed";
        }

        if (status === "CANCELLED") {
            return "status-cancelled";
        }

        return "status-default";
    };


    const updateStatus = async (
        appointmentId,
        newStatus
    ) => {

        const confirmed = window.confirm(
            `Are you sure you want to mark this appointment as ${newStatus}?`
        );

        if (!confirmed) {
            return;
        }

        try {

            const response = await api.put(
                `/appointments/${appointmentId}`,
                {
                    status: newStatus
                }
            );

            setAppointments(
                appointments.map(
                    (appointment) =>
                        appointment.appointment_id ===
                        appointmentId
                            ? response.data
                            : appointment
                )
            );

        } catch (error) {

            console.error(
                "Failed to update appointment:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to update appointment"
            );
        }
    };


    return (

        <div className="app-layout">

            <Sidebar />

            <main className="main-content">

                <Navbar />

                <div className="page-content">

                    <div className="page-header">

                        <div>

                            <h2>Appointments</h2>

                            <p>
                                Manage patient appointments
                            </p>

                        </div>

                        <button
                            className="primary-button"
                            onClick={() =>
                                navigate(
                                    "/appointments/add"
                                )
                            }
                        >
                            + Book Appointment
                        </button>

                    </div>


                    <div className="table-card">

                        {loading ? (

                            <div className="loading-small">
                                Loading appointments...
                            </div>

                        ) : appointments.length === 0 ? (

                            <div className="empty-state">
                                No appointments found.
                            </div>

                        ) : (

                            <table>

                                <thead>

                                    <tr>

                                        <th>ID</th>
                                        <th>Patient</th>
                                        <th>Doctor</th>
                                        <th>Date</th>
                                        <th>Time</th>
                                        <th>Status</th>
                                        <th>Reason</th>
                                        <th>Actions</th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {appointments.map(
                                        (appointment) => (

                                            <tr
                                                key={
                                                    appointment.appointment_id
                                                }
                                            >

                                                <td>
                                                    #
                                                    {
                                                        appointment.appointment_id
                                                    }
                                                </td>

                                                <td>
                                                    <strong>
                                                        {
                                                            getPatientName(
                                                                appointment.patient_id
                                                            )
                                                        }
                                                    </strong>
                                                </td>

                                                <td>
                                                    {
                                                        getDoctorName(
                                                            appointment.doctor_id
                                                        )
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        appointment.appointment_date
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        appointment.appointment_time
                                                    }
                                                </td>

                                                <td>

                                                    <span
                                                        className={
                                                            getStatusClass(
                                                                appointment.status
                                                            )
                                                        }
                                                    >
                                                        {
                                                            appointment.status
                                                        }
                                                    </span>

                                                </td>

                                                <td>
                                                    {
                                                        appointment.reason ||
                                                        "—"
                                                    }
                                                </td>

                                                <td>

                                                    {appointment.status ===
                                                    "SCHEDULED" ? (

                                                        <div className="action-buttons">

                                                            <button
                                                                className="view-button"
                                                                onClick={() =>
                                                                    updateStatus(
                                                                        appointment.appointment_id,
                                                                        "COMPLETED"
                                                                    )
                                                                }
                                                            >
                                                                Complete
                                                            </button>

                                                            <button
                                                                className="delete-button"
                                                                onClick={() =>
                                                                    updateStatus(
                                                                        appointment.appointment_id,
                                                                        "CANCELLED"
                                                                    )
                                                                }
                                                            >
                                                                Cancel
                                                            </button>

                                                        </div>

                                                    ) : (

                                                        <span
                                                            style={{
                                                                color:
                                                                    "#718096",
                                                                fontSize:
                                                                    "12px"
                                                            }}
                                                        >
                                                            No actions
                                                        </span>

                                                    )}

                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>

                        )}

                    </div>

                </div>

            </main>

        </div>
    );
}


export default Appointments;