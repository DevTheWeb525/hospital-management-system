import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function PatientDetails() {

    const { patientId } = useParams();
    const navigate = useNavigate();

    const [patient, setPatient] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const fetchPatient = async () => {

            try {

                const response = await api.get(
                    `/patients/${patientId}`
                );

                setPatient(response.data);

            } catch (error) {

                console.error(
                    "Failed to load patient:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        fetchPatient();

    }, [patientId]);


    if (loading) {
        return <div className="loading">
            Loading patient...
        </div>;
    }


    if (!patient) {
        return <div className="loading">
            Patient not found
        </div>;
    }


    return (

        <div className="app-layout">

            <Sidebar />

            <main className="main-content">

                <Navbar />

                <div className="page-content">

                    <div className="page-header">

                        <div>
                            <h2>Patient Details</h2>

                            <p>
                                Patient #{patient.patient_id}
                            </p>
                        </div>

                        <button
                            className="primary-button"
                            onClick={() =>
                                navigate(
                                    `/patients/${patient.patient_id}/edit`
                                )
                            }
                        >
                            Edit Patient
                        </button>

                    </div>


                    <div className="patient-details-card">

                        <div className="patient-profile">

                            <div className="patient-avatar">
                                {patient.name
                                    ?.charAt(0)
                                    .toUpperCase()}
                            </div>

                            <div>
                                <h2>
                                    {patient.name}
                                </h2>

                                <p>
                                    Patient ID: #
                                    {patient.patient_id}
                                </p>
                            </div>

                        </div>


                        <div className="details-grid">

                            <div className="detail-item">
                                <span>Gender</span>
                                <strong>
                                    {patient.gender || "N/A"}
                                </strong>
                            </div>

                            <div className="detail-item">
                                <span>Date of Birth</span>
                                <strong>
                                    {patient.date_of_birth || "N/A"}
                                </strong>
                            </div>

                            <div className="detail-item">
                                <span>Phone</span>
                                <strong>
                                    {patient.phone || "N/A"}
                                </strong>
                            </div>

                            <div className="detail-item">
                                <span>Blood Group</span>
                                <strong>
                                    {patient.blood_group || "N/A"}
                                </strong>
                            </div>

                            <div className="detail-item">
                                <span>Doctor ID</span>
                                <strong>
                                    {patient.doctor_id || "Not assigned"}
                                </strong>
                            </div>

                            <div className="detail-item">
                                <span>Address</span>
                                <strong>
                                    {patient.address || "N/A"}
                                </strong>
                            </div>

                        </div>


                        <button
                            className="secondary-button"
                            onClick={() =>
                                navigate("/patients")
                            }
                        >
                            ← Back to Patients
                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default PatientDetails;