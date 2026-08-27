import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function Admissions() {

    const [admissions, setAdmissions] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [beds, setBeds] = useState([]);

    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();


    const fetchData = async () => {

        try {

            const [
                admissionsResponse,
                patientsResponse,
                doctorsResponse,
                bedsResponse
            ] = await Promise.all([
                api.get("/admissions/"),
                api.get("/patients/"),
                api.get("/doctors/"),
                api.get("/beds/")
            ]);

            setAdmissions(
                admissionsResponse.data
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
                "Failed to load admissions:",
                error
            );

        } finally {

            setLoading(false);
        }
    };


    useEffect(() => {

        fetchData();

    }, []);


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


    const getStatusClass = (status) => {

        if (status === "ADMITTED") {
            return "admission-active";
        }

        if (status === "DISCHARGED") {
            return "admission-discharged";
        }

        return "admission-default";
    };


    const activeAdmissions =
        admissions.filter(
            (item) =>
                item.status === "ADMITTED"
        ).length;


    const dischargedAdmissions =
        admissions.filter(
            (item) =>
                item.status === "DISCHARGED"
        ).length;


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
                                Admissions
                            </h2>

                            <p>
                                Manage patient admissions
                            </p>

                        </div>


                        <button
                            className="primary-button"
                            onClick={() =>
                                navigate(
                                    "/admissions/add"
                                )
                            }
                        >
                            + New Admission
                        </button>

                    </div>


                    {/* SUMMARY */}

                    <div className="emergency-summary">


                        <div className="emergency-summary-card">

                            <span>
                                Total Admissions
                            </span>

                            <strong>
                                {admissions.length}
                            </strong>

                        </div>


                        <div className="emergency-summary-card">

                            <span>
                                Active
                            </span>

                            <strong>
                                {activeAdmissions}
                            </strong>

                        </div>


                        <div className="emergency-summary-card">

                            <span>
                                Discharged
                            </span>

                            <strong>
                                {dischargedAdmissions}
                            </strong>

                        </div>

                    </div>


                    {/* TABLE */}

                    <div className="table-card">

                        {loading ? (

                            <div className="loading-small">
                                Loading admissions...
                            </div>

                        ) : admissions.length === 0 ? (

                            <div className="empty-state">
                                No admissions found.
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
                                            Admission Date
                                        </th>

                                        <th>
                                            Discharge Date
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                        <th>
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {admissions.map(
                                        (admission) => (

                                            <tr
                                                key={
                                                    admission.admission_id
                                                }
                                            >

                                                <td>
                                                    #
                                                    {
                                                        admission.admission_id
                                                    }
                                                </td>


                                                <td>

                                                    <strong>
                                                        {
                                                            getPatientName(
                                                                admission.patient_id
                                                            )
                                                        }
                                                    </strong>

                                                </td>


                                                <td>
                                                    {
                                                        getDoctorName(
                                                            admission.doctor_id
                                                        )
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        getBedNumber(
                                                            admission.bed_id
                                                        )
                                                    }
                                                </td>


                                                <td>
                                                    {new Date(
                                                        admission.admission_date
                                                    ).toLocaleString()}
                                                </td>


                                                <td>

                                                    {admission.discharge_date
                                                        ? new Date(
                                                            admission.discharge_date
                                                        ).toLocaleString()
                                                        : "—"}

                                                </td>


                                                <td>

                                                    <span
                                                        className={
                                                            getStatusClass(
                                                                admission.status
                                                            )
                                                        }
                                                    >
                                                        {
                                                            admission.status
                                                        }
                                                    </span>

                                                </td>


                                                <td>

                                                    <div className="action-buttons">

                                                        <button
                                                            className="view-button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/admissions/${admission.admission_id}`
                                                                )
                                                            }
                                                        >
                                                            View
                                                        </button>


                                                        {admission.status ===
                                                            "ADMITTED" && (

                                                            <button
                                                                className="edit-button"
                                                                onClick={() =>
                                                                    navigate(
                                                                        `/admissions/${admission.admission_id}/edit`
                                                                    )
                                                                }
                                                            >
                                                                Edit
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


export default Admissions;