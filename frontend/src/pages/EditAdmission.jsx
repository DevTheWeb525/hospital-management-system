import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function EditAdmission() {

    const { admissionId } = useParams();
    const navigate = useNavigate();

    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [beds, setBeds] = useState([]);

    const [formData, setFormData] = useState({
        patient_id: "",
        doctor_id: "",
        bed_id: "",
        status: "ADMITTED"
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    useEffect(() => {

        const fetchData = async () => {

            try {

                const [
                    admissionResponse,
                    patientsResponse,
                    doctorsResponse,
                    bedsResponse
                ] = await Promise.all([
                    api.get(
                        `/admissions/${admissionId}`
                    ),
                    api.get("/patients/"),
                    api.get("/doctors/"),
                    api.get("/beds/")
                ]);

                const admission =
                    admissionResponse.data;

                setFormData({
                    patient_id:
                        admission.patient_id,

                    doctor_id:
                        admission.doctor_id,

                    bed_id:
                        admission.bed_id,

                    status:
                        admission.status
                });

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
                    "Failed to load admission:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        fetchData();

    }, [admissionId]);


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

            await api.put(
                `/admissions/${admissionId}`,
                {
                    patient_id:
                        Number(formData.patient_id),

                    doctor_id:
                        Number(formData.doctor_id),

                    bed_id:
                        Number(formData.bed_id),

                    status:
                        formData.status
                }
            );

            alert(
                "Admission updated successfully"
            );

            navigate(
                `/admissions/${admissionId}`
            );

        } catch (error) {

            console.error(
                "Failed to update admission:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to update admission"
            );

        } finally {

            setSaving(false);
        }
    };


    if (loading) {

        return (
            <div className="loading">
                Loading admission...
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
                                Edit Admission
                            </h2>

                            <p>
                                Admission #{admissionId}
                            </p>

                        </div>

                    </div>


                    <div className="form-card">

                        <form onSubmit={handleSubmit}>

                            <div className="form-grid">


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
                                                </option>

                                            )
                                        )}

                                    </select>

                                </div>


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
                                                    "AVAILABLE" ||
                                                    bed.bed_id ===
                                                    Number(
                                                        formData.bed_id
                                                    )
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


                                <div className="form-group">

                                    <label>
                                        Status
                                    </label>

                                    <select
                                        name="status"
                                        value={
                                            formData.status
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    >

                                        <option value="ADMITTED">
                                            Admitted
                                        </option>

                                        <option value="DISCHARGED">
                                            Discharged
                                        </option>

                                    </select>

                                </div>

                            </div>


                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate(
                                            `/admissions/${admissionId}`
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
                                        ? "Saving..."
                                        : "Save Changes"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default EditAdmission;