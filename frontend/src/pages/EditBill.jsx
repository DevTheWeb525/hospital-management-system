import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function EditBill() {

    const { billId } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        amount: "",
        payment_status: "PENDING",
        payment_method: "",
        description: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    useEffect(() => {

        const fetchBill = async () => {

            try {

                const response = await api.get(
                    `/billing/${billId}`
                );

                const bill = response.data;

                setFormData({
                    amount: bill.amount,
                    payment_status:
                        bill.payment_status,
                    payment_method:
                        bill.payment_method || "",
                    description:
                        bill.description || ""
                });

            } catch (error) {

                console.error(
                    "Failed to load bill:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        fetchBill();

    }, [billId]);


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
                `/billing/${billId}`,
                {
                    amount:
                        Number(formData.amount),

                    payment_status:
                        formData.payment_status,

                    payment_method:
                        formData.payment_method ||
                        null,

                    description:
                        formData.description ||
                        null
                }
            );

            alert(
                "Bill updated successfully"
            );

            navigate(
                `/billing/${billId}`
            );

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.detail ||
                "Failed to update bill"
            );

        } finally {

            setSaving(false);
        }
    };


    if (loading) {

        return (
            <div className="loading">
                Loading bill...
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
                                Edit Bill
                            </h2>

                            <p>
                                Bill #{billId}
                            </p>

                        </div>

                    </div>


                    <div className="form-card">

                        <form
                            onSubmit={
                                handleSubmit
                            }
                        >

                            <div className="form-grid">


                                <div className="form-group">

                                    <label>
                                        Amount (₹)
                                    </label>

                                    <input
                                        type="number"
                                        name="amount"
                                        value={
                                            formData.amount
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        min="1"
                                        step="0.01"
                                        required
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Payment Status
                                    </label>

                                    <select
                                        name="payment_status"
                                        value={
                                            formData.payment_status
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    >

                                        <option value="PENDING">
                                            Pending
                                        </option>

                                        <option value="PAID">
                                            Paid
                                        </option>

                                        <option value="CANCELLED">
                                            Cancelled
                                        </option>

                                    </select>

                                </div>


                                <div className="form-group">

                                    <label>
                                        Payment Method
                                    </label>

                                    <select
                                        name="payment_method"
                                        value={
                                            formData.payment_method
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    >

                                        <option value="">
                                            Select method
                                        </option>

                                        <option value="CASH">
                                            Cash
                                        </option>

                                        <option value="UPI">
                                            UPI
                                        </option>

                                        <option value="CARD">
                                            Card
                                        </option>

                                        <option value="NET_BANKING">
                                            Net Banking
                                        </option>

                                    </select>

                                </div>


                                <div className="form-group full-width">

                                    <label>
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={
                                            formData.description
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        rows="4"
                                    />

                                </div>

                            </div>


                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate(
                                            `/billing/${billId}`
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


export default EditBill;