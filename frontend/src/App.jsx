import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Patients from "./pages/Patients";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddPatient from "./pages/AddPatient";
import PatientDetails from "./pages/PatientDetails";
import EditPatient from "./pages/EditPatient";
import Doctors from "./pages/Doctors";
import AddDoctor from "./pages/AddDoctor";
import DoctorDetails from "./pages/DoctorDetails";
import EditDoctor from "./pages/EditDoctor";
import Appointments from "./pages/Appointments";
import AddAppointment from "./pages/AddAppointment";
import Beds from "./pages/Beds";
import AddBed from "./pages/AddBed";
import BedDetails from "./pages/BedDetails";
import EditBed from "./pages/EditBed";
import EmergencyCases from "./pages/EmergencyCases";
import AddEmergency from "./pages/AddEmergency";
import EmergencyDetails from "./pages/EmergencyDetails";
import EditEmergency from "./pages/EditEmergency";
import Admissions from "./pages/Admissions";
import AddAdmission from "./pages/AddAdmission";
import AdmissionDetails from "./pages/AdmissionDetails";
import EditAdmission from "./pages/EditAdmission";
import Billing from "./pages/Billing";
import AddBill from "./pages/AddBill";
import BillDetails from "./pages/BillDetails";
import EditBill from "./pages/EditBill";
import Prescriptions from "./pages/Prescriptions";
import AddPrescription from "./pages/AddPrescription";
import PrescriptionDetails from "./pages/PrescriptionDetails";
import EditPrescription from "./pages/EditPrescription";
import ProtectedRoute from "./components/ProtectedRoute";
function Placeholder({ name }) {

    return (
        <div style={{ padding: "40px" }}>
            <h1>{name}</h1>
            <p>This module is under development.</p>
        </div>
    );
}


function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

               <Route
                    path="/patients"
                    element={
                    <ProtectedRoute>
                        <Patients />
                    </ProtectedRoute>
                }
                />
                <Route
                    path="/patients/add"
                    element={
                    <ProtectedRoute>
                        <AddPatient />
                    </ProtectedRoute>
                }
                />
                <Route
                    path="/doctors/:doctorId/edit"
                    element={
                    <ProtectedRoute>
                        <EditDoctor />
                    </ProtectedRoute>
                }
                />

                <Route
                    path="/doctors/:doctorId"
                    element={
                    <ProtectedRoute>
                        <DoctorDetails />
                    </ProtectedRoute>
                }
                />
                <Route
                    path="/patients/:patientId/edit"
                    element={
                    <ProtectedRoute>
                        <EditPatient />
                    </ProtectedRoute>
                }
                />
                <Route
                      path="/patients/:patientId"
                      element={
                      <ProtectedRoute>
                          <PatientDetails />
                      </ProtectedRoute>
                  }
                />

                <Route
                      path="/doctors"
                      element={
                      <ProtectedRoute>
                          <Doctors />
                      </ProtectedRoute>
                  }
                  />
                  <Route
                      path="/doctors/add"
                      element={
                      <ProtectedRoute>
                          <AddDoctor />
                      </ProtectedRoute>
                  }
                  />

                <Route
                        path="/appointments"
                        element={
                        <ProtectedRoute>
                        <Appointments />
                        </ProtectedRoute>
                    }
                    />
                    <Route
                        path="/appointments/add"
                        element={
                        <ProtectedRoute>
                            <AddAppointment />
                        </ProtectedRoute>}
                    />

                <Route
                        path="/beds"
                        element={
                        <ProtectedRoute>
                            <Beds />
                        </ProtectedRoute>
                    }
                    />

                <Route
                    path="/beds/add"
                    element={
                    <ProtectedRoute>
                        <AddBed />
                    </ProtectedRoute>
                }
                />    

                <Route
                    path="/beds/:bedId/edit"
                    element={
                    <ProtectedRoute>
                        <EditBed />
                    </ProtectedRoute>
                }
                />

                <Route
                    path="/beds/:bedId"
                    element={
                    <ProtectedRoute>
                        <BedDetails />
                    </ProtectedRoute>
                }
                />
                <Route
                    path="/emergencies"
                    element={<ProtectedRoute>
                            <EmergencyCases />
                        </ProtectedRoute>}
                />

                <Route
                    path="/emergency/add"
                    element={
                    <ProtectedRoute>
                        <AddEmergency />
                    </ProtectedRoute>
                    }
                />

                <Route
                    path="/emergencies/:emergencyId/edit"
                    element={<ProtectedRoute><EditEmergency /></ProtectedRoute>}
                />

                <Route
                    path="/emergencies/:emergencyId"
                    element={<ProtectedRoute><EmergencyDetails /></ProtectedRoute>}
                />

                <Route
                    path="/admissions"
                    element={<ProtectedRoute><Admissions /></ProtectedRoute>}
                />

                <Route
                    path="/admissions/add"
                    element={<ProtectedRoute><AddAdmission /></ProtectedRoute>}
                />

                <Route
                    path="/admissions/:admissionId/edit"
                    element={<ProtectedRoute><EditAdmission /></ProtectedRoute>}
                />

                <Route
                    path="/admissions/:admissionId"
                    element={<ProtectedRoute><AdmissionDetails /></ProtectedRoute>}
                />
                <Route
                    path="/billing"
                    element={<ProtectedRoute><Billing /></ProtectedRoute>}
                />

                <Route
                    path="/billing/add"
                    element={<ProtectedRoute><AddBill /></ProtectedRoute>}
                />
                <Route
                    path="/billing/:billId/edit"
                    element={<ProtectedRoute><EditBill /></ProtectedRoute>}
                />

                <Route
                    path="/billing/:billId"
                    element={<ProtectedRoute><BillDetails /></ProtectedRoute>}
                />
                <Route
                    path="/prescriptions"
                    element={<ProtectedRoute><Prescriptions /></ProtectedRoute>}
                />

                <Route
                    path="/prescriptions/add"
                    element={<ProtectedRoute><AddPrescription /></ProtectedRoute>}
                />

                <Route
                    path="/prescriptions/:prescriptionId/edit"
                    element={<ProtectedRoute><EditPrescription /></ProtectedRoute>}
                />

                <Route
                    path="/prescriptions/:prescriptionId"
                    element={<ProtectedRoute><PrescriptionDetails /></ProtectedRoute>}
                />
            </Routes>

        </BrowserRouter>
    );
}

export default App;