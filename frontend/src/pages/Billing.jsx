import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function Billing() {

    const [bills, setBills] = useState([]);
    const [patients, setPatients] = useState([]);

    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();


    const fetchData = async () => {

        try {

            const [
                billsResponse,
                patientsResponse
            ] = await Promise.all([
                api.get("/billing/"),
                api.get("/patients/")
            ]);

            setBills(
                billsResponse.data
            );

            setPatients(
                patientsResponse.data
            );

        } catch (error) {

            console.error(
                "Failed to load billing data:",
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


    const getStatusClass = (status) => {

        switch (status) {

            case "PAID":
                return "bill-paid";

            case "PENDING":
                return "bill-pending";

            case "CANCELLED":
                return "bill-cancelled";

            default:
                return "bill-default";
        }
    };


    const totalAmount = bills.reduce(
        (total, bill) =>
            total + Number(bill.amount),
        0
    );


    const paidAmount = bills
        .filter(
            (bill) =>
                bill.payment_status === "PAID"
        )
        .reduce(
            (total, bill) =>
                total + Number(bill.amount),
            0
        );


    const pendingAmount = bills
        .filter(
            (bill) =>
                bill.payment_status === "PENDING"
        )
        .reduce(
            (total, bill) =>
                total + Number(bill.amount),
            0
        );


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
                                Billing
                            </h2>

                            <p>
                                Manage hospital bills and payments
                            </p>

                        </div>


                        <button
                            className="primary-button"
                            onClick={() =>
                                navigate(
                                    "/billing/add"
                                )
                            }
                        >
                            + Create Bill
                        </button>

                    </div>


                    {/* SUMMARY */}

                    <div className="emergency-summary">


                        <div className="emergency-summary-card">

                            <span>
                                Total Billing
                            </span>

                            <strong>
                                ₹
                                {totalAmount.toFixed(2)}
                            </strong>

                        </div>


                        <div className="emergency-summary-card">

                            <span>
                                Paid
                            </span>

                            <strong>
                                ₹
                                {paidAmount.toFixed(2)}
                            </strong>

                        </div>


                        <div className="emergency-summary-card">

                            <span>
                                Pending
                            </span>

                            <strong>
                                ₹
                                {pendingAmount.toFixed(2)}
                            </strong>

                        </div>

                    </div>


                    {/* TABLE */}

                    <div className="table-card">

                        {loading ? (

                            <div className="loading-small">
                                Loading bills...
                            </div>

                        ) : bills.length === 0 ? (

                            <div className="empty-state">
                                No bills found.
                            </div>

                        ) : (

                            <table>

                                <thead>

                                    <tr>

                                        <th>
                                            Bill ID
                                        </th>

                                        <th>
                                            Patient
                                        </th>

                                        <th>
                                            Admission ID
                                        </th>

                                        <th>
                                            Amount
                                        </th>

                                        <th>
                                            Payment Method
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

                                    {bills.map(
                                        (bill) => (

                                            <tr
                                                key={
                                                    bill.bill_id
                                                }
                                            >

                                                <td>
                                                    #
                                                    {
                                                        bill.bill_id
                                                    }
                                                </td>


                                                <td>

                                                    <strong>
                                                        {
                                                            getPatientName(
                                                                bill.patient_id
                                                            )
                                                        }
                                                    </strong>

                                                </td>


                                                <td>

                                                    {
                                                        bill.admission_id
                                                            ? `#${bill.admission_id}`
                                                            : "—"
                                                    }

                                                </td>


                                                <td>

                                                    <strong>
                                                        ₹
                                                        {Number(
                                                            bill.amount
                                                        ).toFixed(2)}
                                                    </strong>

                                                </td>


                                                <td>

                                                    {
                                                        bill.payment_method ||
                                                        "—"
                                                    }

                                                </td>


                                                <td>

                                                    <span
                                                        className={
                                                            getStatusClass(
                                                                bill.payment_status
                                                            )
                                                        }
                                                    >
                                                        {
                                                            bill.payment_status
                                                        }
                                                    </span>

                                                </td>


                                                <td>

                                                    {new Date(
                                                        bill.created_at
                                                    ).toLocaleString()}

                                                </td>


                                                <td>

                                                    <div className="action-buttons">

                                                        <button
                                                            className="view-button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/billing/${bill.bill_id}`
                                                                )
                                                            }
                                                        >
                                                            View
                                                        </button>


                                                        <button
                                                            className="edit-button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/billing/${bill.bill_id}/edit`
                                                                )
                                                            }
                                                        >
                                                            Edit
                                                        </button>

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


export default Billing;