import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function AddEmergency() {

    const navigate = useNavigate();

    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [beds, setBeds] = useState([]);

    const [formData, setFormData] = useState({
        patient_id: "",
        doctor_id: "",
        bed_id: "",
        priority: "HIGH",
        description: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    useEffect(() => {

        const fetchData = async () => {

            try {

                const [
                    patientsResponse,
                    doctorsResponse,
                    bedsResponse
                ] = await Promise.all([
                    api.get("/patients/"),
                    api.get("/doctors/"),
                    api.get("/beds/")
                ]);

                setPatients(
                    patientsResponse.data
                );

                setDoctors(
                    doctorsResponse.data
                );

                setBeds(
                    bedsResponse.data
                );

            } catch (error) {

                console.error(
                    "Failed to load emergency form data:",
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
                "/emergencies/",
                {
                    patient_id:
                        Number(formData.patient_id),

                    doctor_id:
                        Number(formData.doctor_id),

                    bed_id:
                        Number(formData.bed_id),

                    priority:
                        formData.priority,

                    description:
                        formData.description
                }
            );

            alert(
                "Emergency case created successfully"
            );

            navigate("/emergencies");

        } catch (error) {

            console.error(
                "Failed to create emergency:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to create emergency case"
            );

        } finally {

            setSaving(false);
        }
    };


    if (loading) {

        return (
            <div className="loading">
                Loading emergency form...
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

                            <h2>New Emergency Case</h2>

                            <p>
                                Register a new emergency case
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
                                                    {doctor.name}
                                                </option>

                                            )
                                        )}

                                    </select>

                                </div>


                                {/* Bed */}

                                <div className="form-group">

                                    <label>
                                        Bed
                                    </label>

                                    <select
                                        name="bed_id"
                                        value={
                                            formData.bed_id
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    >

                                        <option value="">
                                            Select bed
                                        </option>

                                        {beds
                                            .filter(
                                                (bed) =>
                                                    bed.status ===
                                                    "AVAILABLE"
                                            )
                                            .map(
                                                (bed) => (

                                                    <option
                                                        key={
                                                            bed.bed_id
                                                        }
                                                        value={
                                                            bed.bed_id
                                                        }
                                                    >
                                                        Bed{" "}
                                                        {
                                                            bed.bed_number
                                                        }
                                                        {" - "}
                                                        {
                                                            bed.bed_type
                                                        }
                                                    </option>

                                                )
                                            )}

                                    </select>

                                </div>


                                {/* Priority */}

                                <div className="form-group">

                                    <label>
                                        Priority
                                    </label>

                                    <select
                                        name="priority"
                                        value={
                                            formData.priority
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    >

                                        <option value="CRITICAL">
                                            Critical
                                        </option>

                                        <option value="HIGH">
                                            High
                                        </option>

                                        <option value="MEDIUM">
                                            Medium
                                        </option>

                                        <option value="LOW">
                                            Low
                                        </option>

                                    </select>

                                </div>


                                {/* Description */}

                                <div className="form-group full-width">

                                    <label>
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={
                                            formData.description
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        rows="5"
                                        placeholder="Describe the emergency case..."
                                        required
                                    />

                                </div>

                            </div>


                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate(
                                            "/emergencies"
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
                                        ? "Creating..."
                                        : "Create Emergency"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default AddEmergency;