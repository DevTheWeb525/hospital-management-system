import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function EmergencyDetails() {

    const { emergencyId } = useParams();
    const navigate = useNavigate();

    const [emergency, setEmergency] = useState(null);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [beds, setBeds] = useState([]);

    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const fetchData = async () => {

            try {

                const [
                    emergencyResponse,
                    patientsResponse,
                    doctorsResponse,
                    bedsResponse
                ] = await Promise.all([
                    api.get(
                        `/emergencies/${emergencyId}`
                    ),
                    api.get("/patients/"),
                    api.get("/doctors/"),
                    api.get("/beds/")
                ]);

                setEmergency(
                    emergencyResponse.data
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
                    "Failed to load emergency:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        fetchData();

    }, [emergencyId]);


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


    const getPriorityClass = (priority) => {

        switch (priority) {

            case "CRITICAL":
                return "priority-critical";

            case "HIGH":
                return "priority-high";

            case "MEDIUM":
                return "priority-medium";

            case "LOW":
                return "priority-low";

            default:
                return "priority-default";
        }
    };


    const getStatusClass = (status) => {

        if (status === "ACTIVE") {
            return "emergency-active";
        }

        if (status === "RESOLVED") {
            return "emergency-resolved";
        }

        return "emergency-default";
    };


    if (loading) {

        return (
            <div className="loading">
                Loading emergency...
            </div>
        );
    }


    if (!emergency) {

        return (
            <div className="loading">
                Emergency case not found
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
                                Emergency Case
                            </h2>

                            <p>
                                Emergency #
                                {emergency.emergency_id}
                            </p>

                        </div>


                        <button
                            className="primary-button"
                            onClick={() =>
                                navigate(
                                    `/emergencies/${emergency.emergency_id}/edit`
                                )
                            }
                        >
                            Edit Emergency
                        </button>

                    </div>


                    <div className="patient-details-card">


                        <div className="patient-profile">

                            <div className="patient-avatar">
                                E
                            </div>

                            <div>

                                <h2>
                                    Emergency #
                                    {
                                        emergency.emergency_id
                                    }
                                </h2>

                                <p>
                                    {emergency.description}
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
                                            emergency.patient_id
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
                                            emergency.doctor_id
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
                                            emergency.bed_id
                                        )
                                    }
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Priority
                                </span>

                                <strong>

                                    <span
                                        className={
                                            getPriorityClass(
                                                emergency.priority
                                            )
                                        }
                                    >
                                        {
                                            emergency.priority
                                        }
                                    </span>

                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Status
                                </span>

                                <strong>

                                    <span
                                        className={
                                            getStatusClass(
                                                emergency.status
                                            )
                                        }
                                    >
                                        {
                                            emergency.status
                                        }
                                    </span>

                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Created At
                                </span>

                                <strong>
                                    {new Date(
                                        emergency.created_at
                                    ).toLocaleString()}
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Resolved At
                                </span>

                                <strong>
                                    {
                                        emergency.resolved_at
                                            ? new Date(
                                                emergency.resolved_at
                                            ).toLocaleString()
                                            : "Not resolved"
                                    }
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Description
                                </span>

                                <strong>
                                    {
                                        emergency.description ||
                                        "—"
                                    }
                                </strong>

                            </div>

                        </div>


                        <button
                            className="secondary-button"
                            onClick={() =>
                                navigate(
                                    "/emergencies"
                                )
                            }
                        >
                            ← Back to Emergencies
                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default EmergencyDetails;