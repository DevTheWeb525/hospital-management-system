import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function PrescriptionDetails() {

    const { prescriptionId } = useParams();
    const navigate = useNavigate();

    const [prescription, setPrescription] =
        useState(null);

    const [patients, setPatients] =
        useState([]);

    const [doctors, setDoctors] =
        useState([]);

    const [loading, setLoading] =
        useState(true);


    useEffect(() => {

        const fetchData = async () => {

            try {

                const [
                    prescriptionResponse,
                    patientsResponse,
                    doctorsResponse
                ] = await Promise.all([
                    api.get(
                        `/prescriptions/${prescriptionId}`
                    ),
                    api.get("/patients/"),
                    api.get("/doctors/")
                ]);

                setPrescription(
                    prescriptionResponse.data
                );

                setPatients(
                    patientsResponse.data
                );

                setDoctors(
                    doctorsResponse.data
                );

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);
            }
        };

        fetchData();

    }, [prescriptionId]);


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


    if (loading) {

        return (
            <div className="loading">
                Loading prescription...
            </div>
        );
    }


    if (!prescription) {

        return (
            <div className="loading">
                Prescription not found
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
                                Prescription Details
                            </h2>

                            <p>
                                Prescription #
                                {
                                    prescription.prescription_id
                                }
                            </p>

                        </div>


                        <button
                            className="edit-button"
                            onClick={() =>
                                navigate(
                                    `/prescriptions/${prescription.prescription_id}/edit`
                                )
                            }
                        >
                            Edit
                        </button>

                    </div>


                    <div className="patient-details-card">


                        <div className="patient-profile">

                            <div className="patient-avatar">
                                Rx
                            </div>

                            <div>

                                <h2>
                                    {
                                        prescription.medicine
                                    }
                                </h2>

                                <p>
                                    Prescription #
                                    {
                                        prescription.prescription_id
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
                                            prescription.patient_id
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
                                            prescription.doctor_id
                                        )
                                    }
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Medicine
                                </span>

                                <strong>
                                    {
                                        prescription.medicine
                                    }
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Dosage
                                </span>

                                <strong>
                                    {
                                        prescription.dosage
                                    }
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Frequency
                                </span>

                                <strong>
                                    {
                                        prescription.frequency
                                    }
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Duration
                                </span>

                                <strong>
                                    {
                                        prescription.duration
                                    }
                                </strong>

                            </div>


                            <div className="detail-item full-width">

                                <span>
                                    Instructions
                                </span>

                                <strong>
                                    {
                                        prescription.instructions ||
                                        "No additional instructions"
                                    }
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Created
                                </span>

                                <strong>
                                    {new Date(
                                        prescription.created_at
                                    ).toLocaleString()}
                                </strong>

                            </div>

                        </div>


                        <button
                            className="secondary-button"
                            onClick={() =>
                                navigate(
                                    "/prescriptions"
                                )
                            }
                        >
                            ← Back to Prescriptions
                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default PrescriptionDetails;