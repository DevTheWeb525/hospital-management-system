import { useEffect, useState } from "react";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function Dashboard() {

    const [stats, setStats] = useState({
        patients: 0,
        doctors: 0,
        beds: 0,
        availableBeds: 0,
        occupiedBeds: 0,
        appointments: 0,
        emergencies: 0,
        admissions: 0,
        bills: 0,
        pendingBills: 0,
        prescriptions: 0
    });

    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const fetchDashboardData = async () => {

            try {

                const responses =
                    await Promise.allSettled([

                        api.get("/patients/"),

                        api.get("/doctors/"),

                        api.get("/beds/"),

                        api.get("/appointments/"),

                        api.get("/emergencies/"),

                        api.get("/admissions/"),

                        api.get("/billing/"),

                        api.get("/prescriptions/")

                    ]);


                const getData = (index) => {

                    const result =
                        responses[index];

                    if (
                        result.status ===
                        "fulfilled"
                    ) {
                        return result.value.data;
                    }

                    console.error(
                        "Dashboard request failed:",
                        result.reason
                    );

                    return [];
                };


                const patients =
                    getData(0);

                const doctors =
                    getData(1);

                const beds =
                    getData(2);

                const appointments =
                    getData(3);

                const emergencies =
                    getData(4);

                const admissions =
                    getData(5);

                const bills =
                    getData(6);

                const prescriptions =
                    getData(7);


                const today =
                    new Date()
                        .toISOString()
                        .split("T")[0];


                const todayAppointments =
                    appointments.filter(
                        (appointment) => {

                            if (
                                !appointment.appointment_date
                            ) {
                                return false;
                            }

                            return String(
                                appointment.appointment_date
                            ).startsWith(today);
                        }
                    );


                const activeEmergencies =
                    emergencies.filter(
                        (emergency) =>
                            emergency.status ===
                            "ACTIVE"
                    );


                const pendingBills =
                    bills.filter(
                        (bill) =>
                            bill.payment_status ===
                            "PENDING"
                    );


                const availableBeds =
                    beds.filter(
                        (bed) =>
                            bed.status ===
                            "AVAILABLE"
                    );


                const occupiedBeds =
                    beds.filter(
                        (bed) =>
                            bed.status ===
                            "OCCUPIED"
                    );


                const activeAdmissions =
                    admissions.filter(
                        (admission) =>
                            admission.status ===
                            "ADMITTED"
                    );


                setStats({

                    patients:
                        patients.length,

                    doctors:
                        doctors.length,

                    beds:
                        beds.length,

                    availableBeds:
                        availableBeds.length,

                    occupiedBeds:
                        occupiedBeds.length,

                    appointments:
                        todayAppointments.length,

                    emergencies:
                        activeEmergencies.length,

                    admissions:
                        activeAdmissions.length,

                    bills:
                        bills.length,

                    pendingBills:
                        pendingBills.length,

                    prescriptions:
                        prescriptions.length

                });


            } catch (error) {

                console.error(
                    "Failed to load dashboard:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };


        fetchDashboardData();

    }, []);


    if (loading) {

        return (

            <div className="app-layout">

                <Sidebar />

                <main className="main-content">

                    <Navbar />

                    <div className="page-content">

                        <div className="loading">

                            Loading dashboard...

                        </div>

                    </div>

                </main>

            </div>
        );
    }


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
                                Hospital Dashboard
                            </h2>

                            <p>
                                Overview of hospital operations
                            </p>

                        </div>

                    </div>


                    {/* MAIN STATISTICS */}

                    <div className="dashboard-grid">


                        <div className="dashboard-card">

                            <span>
                                Total Patients
                            </span>

                            <strong>
                                {stats.patients}
                            </strong>

                        </div>


                        <div className="dashboard-card">

                            <span>
                                Total Doctors
                            </span>

                            <strong>
                                {stats.doctors}
                            </strong>

                        </div>


                        <div className="dashboard-card">

                            <span>
                                Total Beds
                            </span>

                            <strong>
                                {stats.beds}
                            </strong>

                        </div>


                        <div className="dashboard-card">

                            <span>
                                Today's Appointments
                            </span>

                            <strong>
                                {stats.appointments}
                            </strong>

                        </div>


                    </div>


                    {/* HOSPITAL STATUS */}

                    <h3 className="section-title">
                        Hospital Status
                    </h3>


                    <div className="dashboard-grid">


                        <div className="dashboard-card">

                            <span>
                                Available Beds
                            </span>

                            <strong>
                                {stats.availableBeds}
                            </strong>

                        </div>


                        <div className="dashboard-card">

                            <span>
                                Occupied Beds
                            </span>

                            <strong>
                                {stats.occupiedBeds}
                            </strong>

                        </div>


                        <div className="dashboard-card">

                            <span>
                                Active Admissions
                            </span>

                            <strong>
                                {stats.admissions}
                            </strong>

                        </div>


                        <div className="dashboard-card">

                            <span>
                                Active Emergencies
                            </span>

                            <strong>
                                {stats.emergencies}
                            </strong>

                        </div>


                    </div>


                    {/* ADMINISTRATION */}

                    <h3 className="section-title">
                        Administration
                    </h3>


                    <div className="dashboard-grid">


                        <div className="dashboard-card">

                            <span>
                                Total Bills
                            </span>

                            <strong>
                                {stats.bills}
                            </strong>

                        </div>


                        <div className="dashboard-card">

                            <span>
                                Pending Bills
                            </span>

                            <strong>
                                {stats.pendingBills}
                            </strong>

                        </div>


                        <div className="dashboard-card">

                            <span>
                                Prescriptions
                            </span>

                            <strong>
                                {stats.prescriptions}
                            </strong>

                        </div>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default Dashboard;