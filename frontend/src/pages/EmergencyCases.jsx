import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function EmergencyCases() {

    const [cases, setCases] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [beds, setBeds] = useState([]);

    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();


    const fetchData = async () => {

        try {

            const [
                emergencyResponse,
                patientsResponse,
                doctorsResponse,
                bedsResponse
            ] = await Promise.all([
                api.get("/emergencies/"),
                api.get("/patients/"),
                api.get("/doctors/"),
                api.get("/beds/")
            ]);

            setCases(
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
                "Failed to load emergency data:",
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


    const getBedNumber = (bedId) => {

        const bed = beds.find(
            (item) =>
                item.bed_id === bedId
        );

        return bed
            ? bed.bed_number
            : `Bed #${bedId}`;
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

        if (status === "UNDER_TREATMENT") {
            return "emergency-treatment";
        }

        if (status === "RESOLVED") {
            return "emergency-resolved";
        }

        return "emergency-default";
    };


    const activeCases = cases.filter(
        (item) =>
            item.status === "ACTIVE"
    ).length;


    const criticalCases = cases.filter(
        (item) =>
            item.priority === "CRITICAL" &&
            item.status === "ACTIVE"
    ).length;


    const resolveEmergency = async (emergencyId) => {

        const confirmed = window.confirm(
            "Are you sure you want to resolve this emergency case?"
        );

        if (!confirmed) {
            return;
        }


        try {

            const response = await api.put(
                `/emergencies/${emergencyId}`,
                {
                    status: "RESOLVED"
                }
            );


            setCases(
                cases.map(
                    (item) =>
                        item.emergency_id === emergencyId
                            ? response.data
                            : item
                )
            );


            alert(
                "Emergency case resolved successfully"
            );

        } catch (error) {

            console.error(
                "Failed to resolve emergency:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to resolve emergency case"
            );
        }
    };


    return (

        <div className="app-layout">

            <Sidebar />

            <main className="main-content">

                <Navbar />

                <div className="page-content">


                    {/* PAGE HEADER */}

                    <div className="page-header">

                        <div>

                            <h2>
                                Emergency Cases
                            </h2>

                            <p>
                                Monitor and manage emergency cases
                            </p>

                        </div>


                        <button
                            className="primary-button"
                            onClick={() =>
                                navigate(
                                    "/emergency/add"
                                )
                            }
                        >
                            + New Emergency
                        </button>

                    </div>


                    {/* SUMMARY */}

                    <div className="emergency-summary">


                        <div className="emergency-summary-card">

                            <span>
                                Total Cases
                            </span>

                            <strong>
                                {cases.length}
                            </strong>

                        </div>


                        <div className="emergency-summary-card">

                            <span>
                                Active
                            </span>

                            <strong>
                                {activeCases}
                            </strong>

                        </div>


                        <div className="emergency-summary-card">

                            <span>
                                Critical
                            </span>

                            <strong>
                                {criticalCases}
                            </strong>

                        </div>


                    </div>


                    {/* TABLE */}

                    <div className="table-card">


                        {loading ? (

                            <div className="loading-small">
                                Loading emergency cases...
                            </div>

                        ) : cases.length === 0 ? (

                            <div className="empty-state">
                                No emergency cases found.
                            </div>

                        ) : (

                            <table>

                                <thead>

                                    <tr>

                                        <th>ID</th>

                                        <th>
                                            Patient
                                        </th>

                                        <th>
                                            Doctor
                                        </th>

                                        <th>
                                            Bed
                                        </th>

                                        <th>
                                            Priority
                                        </th>

                                        <th>
                                            Description
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                        <th>
                                            Created
                                        </th>

                                        <th>
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {cases.map(
                                        (emergency) => (

                                            <tr
                                                key={
                                                    emergency.emergency_id
                                                }
                                            >


                                                {/* ID */}

                                                <td>

                                                    #
                                                    {
                                                        emergency.emergency_id
                                                    }

                                                </td>


                                                {/* PATIENT */}

                                                <td>

                                                    <strong>

                                                        {
                                                            getPatientName(
                                                                emergency.patient_id
                                                            )
                                                        }

                                                    </strong>

                                                </td>


                                                {/* DOCTOR */}

                                                <td>

                                                    {
                                                        getDoctorName(
                                                            emergency.doctor_id
                                                        )
                                                    }

                                                </td>


                                                {/* BED */}

                                                <td>

                                                    {
                                                        getBedNumber(
                                                            emergency.bed_id
                                                        )
                                                    }

                                                </td>


                                                {/* PRIORITY */}

                                                <td>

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

                                                </td>


                                                {/* DESCRIPTION */}

                                                <td>

                                                    {
                                                        emergency.description ||
                                                        "—"
                                                    }

                                                </td>


                                                {/* STATUS */}

                                                <td>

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

                                                </td>


                                                {/* CREATED */}

                                                <td>

                                                    {new Date(
                                                        emergency.created_at
                                                    ).toLocaleString()}

                                                </td>


                                                {/* ACTIONS */}

                                                <td>

                                                    <div className="action-buttons">


                                                        <button
                                                            className="view-button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/emergencies/${emergency.emergency_id}`
                                                                )
                                                            }
                                                        >
                                                            View
                                                        </button>


                                                        {emergency.status !==
                                                            "RESOLVED" && (

                                                            <button
                                                                className="edit-button"
                                                                onClick={() =>
                                                                    navigate(
                                                                        `/emergencies/${emergency.emergency_id}/edit`
                                                                    )
                                                                }
                                                            >
                                                                Edit
                                                            </button>

                                                        )}


                                                        {emergency.status ===
                                                            "ACTIVE" && (

                                                            <button
                                                                className="complete-button"
                                                                onClick={() =>
                                                                    resolveEmergency(
                                                                        emergency.emergency_id
                                                                    )
                                                                }
                                                            >
                                                                Resolve
                                                            </button>

                                                        )}


                                                    </div>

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


export default EmergencyCases;