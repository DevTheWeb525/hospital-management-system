import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function AddAdmission() {

    const navigate = useNavigate();

    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [beds, setBeds] = useState([]);

    const [formData, setFormData] = useState({
        patient_id: "",
        doctor_id: "",
        bed_id: ""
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
                    "Failed to load admission data:",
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
                "/admissions/",
                {
                    patient_id:
                        Number(formData.patient_id),

                    doctor_id:
                        Number(formData.doctor_id),

                    bed_id:
                        Number(formData.bed_id)
                }
            );

            alert(
                "Patient admitted successfully"
            );

            navigate("/admissions");

        } catch (error) {

            console.error(
                "Failed to create admission:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to create admission"
            );

        } finally {

            setSaving(false);
        }
    };


    if (loading) {

        return (
            <div className="loading">
                Loading admission form...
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

                            <h2>
                                New Admission
                            </h2>

                            <p>
                                Admit a patient
                            </p>

                        </div>

                    </div>


                    <div className="form-card">

                        <form onSubmit={handleSubmit}>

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
                                                    {doctor.name}
                                                </option>

                                            )
                                        )}

                                    </select>

                                </div>


                                {/* BED */}

                                <div className="form-group">

                                    <label>
                                        Available Bed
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
                                            Select available bed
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

                            </div>


                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate(
                                            "/admissions"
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
                                        ? "Admitting..."
                                        : "Admit Patient"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default AddAdmission;