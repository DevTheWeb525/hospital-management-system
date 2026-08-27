import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function AddPrescription() {

    const navigate = useNavigate();

    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        patient_id: "",
        doctor_id: "",
        medicine: "",
        dosage: "",
        frequency: "",
        duration: "",
        instructions: ""
    });


    // =========================
    // LOAD PATIENTS & DOCTORS
    // =========================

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

                alert(
                    error.response?.data?.detail ||
                    "Failed to load form data"
                );

            } finally {

                setLoading(false);
            }
        };

        fetchData();

    }, []);


    // =========================
    // HANDLE INPUT
    // =========================

    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };


    // =========================
    // SUBMIT
    // =========================

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (!formData.patient_id) {

            alert("Please select a patient");
            return;
        }

        if (!formData.doctor_id) {

            alert("Please select a doctor");
            return;
        }

        setSaving(true);


        try {

            const response = await api.post(
                "/prescriptions/",
                {
                    patient_id:
                        Number(formData.patient_id),

                    doctor_id:
                        Number(formData.doctor_id),

                    medicine:
                        formData.medicine.trim(),

                    dosage:
                        formData.dosage.trim(),

                    frequency:
                        formData.frequency.trim(),

                    duration:
                        formData.duration.trim(),

                    instructions:
                        formData.instructions.trim() ||
                        null
                }
            );


            console.log(
                "Prescription created:",
                response.data
            );


            alert(
                "Prescription created successfully"
            );


            navigate(
                "/prescriptions"
            );

        } catch (error) {

            console.error(
                "Failed to create prescription:",
                error
            );


            const message =
                error.response?.data?.detail;


            if (Array.isArray(message)) {

                alert(
                    message
                        .map(
                            (item) =>
                                item.msg
                        )
                        .join("\n")
                );

            } else {

                alert(
                    message ||
                    "Failed to create prescription"
                );
            }

        } finally {

            setSaving(false);
        }
    };


    // =========================
    // LOADING
    // =========================

    if (loading) {

        return (

            <div className="app-layout">

                <Sidebar />

                <main className="main-content">

                    <Navbar />

                    <div className="page-content">

                        <div className="loading">

                            Loading prescription form...

                        </div>

                    </div>

                </main>

            </div>
        );
    }


    // =========================
    // PAGE
    // =========================

    return (

        <div className="app-layout">

            <Sidebar />

            <main className="main-content">

                <Navbar />

                <div className="page-content">


                    {/* HEADER */}

                    <div className="page-header">

                        <div>

                            <h2>
                                New Prescription
                            </h2>

                            <p>
                                Create a prescription for a patient
                            </p>

                        </div>

                    </div>


                    {/* FORM */}

                    <div className="form-card">

                        <form
                            onSubmit={
                                handleSubmit
                            }
                        >

                            <div className="form-grid">


                                {/* PATIENT */}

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


                                {/* DOCTOR */}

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


                                        {doctors.map(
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


                                {/* MEDICINE */}

                                <div className="form-group">

                                    <label>
                                        Medicine
                                    </label>

                                    <input
                                        type="text"
                                        name="medicine"
                                        value={
                                            formData.medicine
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="e.g. Paracetamol"
                                        required
                                    />

                                </div>


                                {/* DOSAGE */}

                                <div className="form-group">

                                    <label>
                                        Dosage
                                    </label>

                                    <input
                                        type="text"
                                        name="dosage"
                                        value={
                                            formData.dosage
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="e.g. 500 mg"
                                        required
                                    />

                                </div>


                                {/* FREQUENCY */}

                                <div className="form-group">

                                    <label>
                                        Frequency
                                    </label>

                                    <select
                                        name="frequency"
                                        value={
                                            formData.frequency
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    >

                                        <option value="">
                                            Select frequency
                                        </option>

                                        <option value="Once daily">
                                            Once daily
                                        </option>

                                        <option value="Twice daily">
                                            Twice daily
                                        </option>

                                        <option value="Thrice daily">
                                            Thrice daily
                                        </option>

                                        <option value="Every 4 hours">
                                            Every 4 hours
                                        </option>

                                        <option value="Every 6 hours">
                                            Every 6 hours
                                        </option>

                                        <option value="Every 8 hours">
                                            Every 8 hours
                                        </option>

                                        <option value="As needed">
                                            As needed
                                        </option>

                                    </select>

                                </div>


                                {/* DURATION */}

                                <div className="form-group">

                                    <label>
                                        Duration
                                    </label>

                                    <input
                                        type="text"
                                        name="duration"
                                        value={
                                            formData.duration
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="e.g. 5 days"
                                        required
                                    />

                                </div>


                                {/* INSTRUCTIONS */}

                                <div className="form-group full-width">

                                    <label>
                                        Instructions
                                    </label>

                                    <textarea
                                        name="instructions"
                                        value={
                                            formData.instructions
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        rows="4"
                                        placeholder="e.g. Take after food..."
                                    />

                                </div>

                            </div>


                            {/* ACTIONS */}

                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate(
                                            "/prescriptions"
                                        )
                                    }
                                    disabled={saving}
                                >
                                    Cancel
                                </button>


                                <button
                                    type="submit"
                                    className="primary-button"
                                    disabled={saving}
                                >

                                    {saving
                                        ? "Creating..."
                                        : "Create Prescription"}

                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default AddPrescription;