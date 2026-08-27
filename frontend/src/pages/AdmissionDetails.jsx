import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function AdmissionDetails() {

    const { admissionId } = useParams();
    const navigate = useNavigate();

    const [admission, setAdmission] = useState(null);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [beds, setBeds] = useState([]);

    const [loading, setLoading] = useState(true);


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

                setAdmission(
                    admissionResponse.data
                );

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


    const getPatientName = (id) => {

        const patient = patients.find(
            (item) =>
                item.patient_id === id
        );

        return patient
            ? patient.name
            : `Patient #${id}`;
    };


    const getDoctorName = (id) => {

        const doctor = doctors.find(
            (item) =>
                item.doctor_id === id
        );

        return doctor
            ? `Dr. ${doctor.name}`
            : `Doctor #${id}`;
    };


    const getBedNumber = (id) => {

        const bed = beds.find(
            (item) =>
                item.bed_id === id
        );

        return bed
            ? bed.bed_number
            : `Bed #${id}`;
    };


    if (loading) {

        return (
            <div className="loading">
                Loading admission...
            </div>
        );
    }


    if (!admission) {

        return (
            <div className="loading">
                Admission not found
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
                                Admission Details
                            </h2>

                            <p>
                                Admission #
                                {admission.admission_id}
                            </p>

                        </div>


                        {admission.status ===
                            "ADMITTED" && (

                            <button
                                className="primary-button"
                                onClick={() =>
                                    navigate(
                                        `/admissions/${admission.admission_id}/edit`
                                    )
                                }
                            >
                                Edit Admission
                            </button>

                        )}

                    </div>


                    <div className="patient-details-card">

                        <div className="patient-profile">

                            <div className="patient-avatar">
                                A
                            </div>

                            <div>

                                <h2>
                                    {
                                        getPatientName(
                                            admission.patient_id
                                        )
                                    }
                                </h2>

                                <p>
                                    Admission #
                                    {
                                        admission.admission_id
                                    }
                                </p>

                            </div>

                        </div>


                        <div className="details-grid">

                            <div className="detail-item">

                                <span>
                                    Patient
                                </span>

                                <strong>
                                    {
                                        getPatientName(
                                            admission.patient_id
                                        )
                                    }
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Doctor
                                </span>

                                <strong>
                                    {
                                        getDoctorName(
                                            admission.doctor_id
                                        )
                                    }
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Bed
                                </span>

                                <strong>
                                    {
                                        getBedNumber(
                                            admission.bed_id
                                        )
                                    }
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Status
                                </span>

                                <strong>
                                    {admission.status}
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Admission Date
                                </span>

                                <strong>
                                    {new Date(
                                        admission.admission_date
                                    ).toLocaleString()}
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Discharge Date
                                </span>

                                <strong>
                                    {admission.discharge_date
                                        ? new Date(
                                            admission.discharge_date
                                        ).toLocaleString()
                                        : "Not discharged"}
                                </strong>

                            </div>

                        </div>


                        {admission.status ===
                            "ADMITTED" && (

                            <button
                                className="complete-button"
                                onClick={async () => {

                                    const confirmed =
                                        window.confirm(
                                            "Discharge this patient?"
                                        );

                                    if (!confirmed) {
                                        return;
                                    }

                                    try {

                                        await api.put(
                                            `/admissions/${admission.admission_id}`,
                                            {
                                                status:
                                                    "DISCHARGED"
                                            }
                                        );

                                        alert(
                                            "Patient discharged successfully"
                                        );

                                        navigate(
                                            "/admissions"
                                        );

                                    } catch (error) {

                                        alert(
                                            error.response
                                                ?.data
                                                ?.detail ||
                                            "Failed to discharge patient"
                                        );
                                    }

                                }}
                            >
                                Discharge Patient
                            </button>

                        )}


                        <button
                            className="secondary-button"
                            onClick={() =>
                                navigate(
                                    "/admissions"
                                )
                            }
                        >
                            ← Back to Admissions
                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default AdmissionDetails;