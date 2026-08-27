import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function AddAppointment() {

    const navigate = useNavigate();

    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [formData, setFormData] = useState({
        patient_id: "",
        doctor_id: "",
        appointment_date: "",
        appointment_time: "",
        reason: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    useEffect(() => {

        const fetchData = async () => {

            try {

                const [
                    patientsResponse,
                    doctorsResponse
                ] = await Promise.all([
                    api.get("/patients/"),
                    api.get("/doctors/")
                ]);

                setPatients(
                    patientsResponse.data
                );

                setDoctors(
                    doctorsResponse.data
                );

            } catch (error) {

                console.error(
                    "Failed to load patients/doctors:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        fetchData();

    }, []);


    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };


    const handleSubmit = async (event) => {

        event.preventDefault();

        setSaving(true);

        try {

            await api.post(
                "/appointments/",
                {
                    patient_id:
                        Number(formData.patient_id),

                    doctor_id:
                        Number(formData.doctor_id),

                    appointment_date:
                        formData.appointment_date,

                    appointment_time:
                        formData.appointment_time,

                    reason:
                        formData.reason || null
                }
            );

            alert(
                "Appointment booked successfully"
            );

            navigate("/appointments");

        } catch (error) {

            console.error(
                "Failed to book appointment:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to book appointment"
            );

        } finally {

            setSaving(false);
        }
    };


    if (loading) {

        return (
            <div className="loading">
                Loading form...
            </div>
        );
    }


    return (

        <div className="app-layout">

            <Sidebar />

            <main className="main-content">

                <Navbar />

                <div className="page-content">

                    <div className="page-header">

                        <div>

                            <h2>Book Appointment</h2>

                            <p>
                                Schedule a patient consultation
                            </p>

                        </div>

                    </div>


                    <div className="form-card">

                        <form onSubmit={handleSubmit}>

                            <div className="form-grid">


                                {/* Patient */}

                                <div className="form-group">

                                    <label>
                                        Patient
                                    </label>

                                    <select
                                        name="patient_id"
                                        value={
                                            formData.patient_id
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    >

                                        <option value="">
                                            Select patient
                                        </option>

                                        {patients.map(
                                            (patient) => (

                                                <option
                                                    key={
                                                        patient.patient_id
                                                    }
                                                    value={
                                                        patient.patient_id
                                                    }
                                                >
                                                    {patient.name}
                                                    {" "}
                                                    (#
                                                    {
                                                        patient.patient_id
                                                    })
                                                </option>

                                            )
                                        )}

                                    </select>

                                </div>


                                {/* Doctor */}

                                <div className="form-group">

                                    <label>
                                        Doctor
                                    </label>

                                    <select
                                        name="doctor_id"
                                        value={
                                            formData.doctor_id
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    >

                                        <option value="">
                                            Select doctor
                                        </option>

                                        {doctors
                                            .filter(
                                                (doctor) =>
                                                    doctor.availability_status !==
                                                    "OFF_DUTY"
                                            )
                                            .map(
                                                (doctor) => (

                                                    <option
                                                        key={
                                                            doctor.doctor_id
                                                        }
                                                        value={
                                                            doctor.doctor_id
                                                        }
                                                    >
                                                        Dr.{" "}
                                                        {
                                                            doctor.name
                                                        }
                                                    </option>

                                                )
                                            )}

                                    </select>

                                </div>


                                {/* Date */}

                                <div className="form-group">

                                    <label>
                                        Appointment Date
                                    </label>

                                    <input
                                        type="date"
                                        name="appointment_date"
                                        value={
                                            formData.appointment_date
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    />

                                </div>


                                {/* Time */}

                                <div className="form-group">

                                    <label>
                                        Appointment Time
                                    </label>

                                    <input
                                        type="time"
                                        name="appointment_time"
                                        value={
                                            formData.appointment_time
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    />

                                </div>


                                {/* Reason */}

                                <div className="form-group full-width">

                                    <label>
                                        Reason for Visit
                                    </label>

                                    <textarea
                                        name="reason"
                                        value={
                                            formData.reason
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        rows="4"
                                        placeholder="Enter reason for appointment"
                                    />

                                </div>

                            </div>


                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate(
                                            "/appointments"
                                        )
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="primary-button"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Booking..."
                                        : "Book Appointment"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default AddAppointment;