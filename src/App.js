import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import ChangePassword from "./pages/ChangePassword";
import DashboardLayout from "./pages/DashboardLayout";

import Patients from "./pages/Patients";
import PatientProfile from "./pages/PatientProfile";
import CreatePatient from "./pages/CreatePatient";
import EditPatient from "./pages/EditPatient";

import Visits from "./pages/Visits";
import CreateVisit from "./pages/CreateVisit";
import EditVisit from "./pages/EditVisit";

import Triage from "./pages/Triage";
import CreateTriage from "./pages/CreateTriage";

import Diagnoses from "./pages/Diagnoses";
import CreateDiagnosis from "./pages/CreateDiagnosis";

import LabOrders from "./pages/LabOrders";
import CreateLabOrder from "./pages/CreateLabOrder";

import LabResults from "./pages/LabResults";
import CreateLabResult from "./pages/CreateLabResult";

import Dispense from "./pages/Dispense";
import CreateDispense from "./pages/CreateDispense";

import Prescriptions from "./pages/Prescriptions";
import CreatePrescription from "./pages/CreatePrescription";

import Billing from "./pages/Billing";
import Payment from "./pages/Payment";
import Insurance from "./pages/Insurance";
import Records from "./pages/MedicalRecords";
import CreateRecord from "./pages/CreateMedicalRecord";
import Medications from "./pages/Medications";
import Stock from "./pages/MedicationStock";
import Queue from "./pages/Queue";
import AddToQueue from "./pages/AddToQueue";
import QueueDashboard from "./pages/QueueDashboard";
import Appointments from "./pages/Appointments";
import CreateAppointment from "./pages/CreateAppointment";

import Units from "./pages/Units";
import CreateUnit from "./pages/CreateUnit";

import Users from "./pages/Users";
import CreateUser from "./pages/CreateUser";
import AuditLogs from "./pages/Auditlogs";
import AppointmentsCalendar from "./pages/AppointmentsCalendar";

import Admissions from "./pages/Admissions";
import Beds from "./pages/Beds";
import Discharge from "./pages/Discharge";
import WardView from "./pages/WardView";
import BedAnalytics from "./pages/BedAnalytics";

import Pregnancies from "./pages/Pregnancies";
import CreatePregnancy from "./pages/CreatePregnancy";
import PregnancyTimeline from "./pages/PregnancyTimeLine";
import PregnancySummary from "./pages/PregnancySummary";
import AntenatalVisits from "./pages/AntenatalVisits";
import CreateAntenatalVisit from "./pages/CreateAntenatalVisit";
import Deliveries from "./pages/Deliveries";
import CreateDelivery from "./pages/CreateDelivery";
import Referrals from "./pages/Referrals";
import CreateReferral from "./pages/CreateReferral";
import PostnatalVisits from "./pages/PostnatalVisits";
import CreatePostnatalVisit from "./pages/CreatePostNatalVisit";
import Abortions  from "./pages/Abortions";
import CreateAbortion from "./pages/CreateAbortion";
import Hospitals from "./pages/Hospitals";
import CreateHospital from "./pages/CreateHospital";
import EditHospital from "./pages/EditHospital";
import Reporting from "./pages/Reporting";

function App() {
  return (
    <Router>
      <Routes>

        {/* LOGIN */}
        <Route path="/" element={<Login />} />
        <Route path="/change-password" element={<ChangePassword />} />

        {/* DASHBOARD */}
        <Route path="/dashboard" element={<DashboardLayout />}>
        

          {/* PATIENTS */}
          <Route path="patients" element={<Patients />} />
          <Route path="patients/:id" element={<PatientProfile />} />
          <Route path="create-patient" element={<CreatePatient />} />
          <Route path="edit-patient/:id" element={<EditPatient />} />

          {/* VISITS */}
          <Route path="visits" element={<Visits />} />
          <Route path="visits/create" element={<CreateVisit />} />
          <Route path="visits/edit/:id" element={<EditVisit />} />

          {/* TRIAGE */}
          <Route path="triage" element={<Triage />} />
          <Route path="triage/create" element={<CreateTriage />} />

          {/* DIAGNOSIS */}
          <Route path="diagnoses" element={<Diagnoses />} />
          <Route path="diagnoses/create" element={<CreateDiagnosis />} />

          {/* LAB */}
          <Route path="lab-orders" element={<LabOrders />} />
          <Route path="lab-orders/create" element={<CreateLabOrder />} />

          <Route path="lab-results" element={<LabResults />} />
          <Route path="lab-results/create" element={<CreateLabResult />} />

          {/* PHARMACY */}
          <Route path="dispense" element={<Dispense />} />
          <Route path="dispense/create" element={<CreateDispense />} />

          <Route path="prescriptions" element={<Prescriptions />} />
          <Route path="prescriptions/create" element={<CreatePrescription />} />

          {/* BILLING */}
          <Route path="billing" element={<Billing />} />
          <Route path="payments" element={<Payment />} />
          <Route path="insurance" element={<Insurance />} />

          {/* RECORDS */}
          <Route path="records" element={<Records />} />
          <Route path="records/create" element={<CreateRecord />} />

          {/* MEDICATION */}
          <Route path="medications" element={<Medications />} />
          <Route path="stock" element={<Stock />} />

          {/* QUEUE */}
          <Route path="queue" element={<Queue />} />
          <Route path="queue/add" element={<AddToQueue />} />
          <Route path="queue/dashboard" element={<QueueDashboard />} />

         {/* APPOINTMENTS */}
<Route path="appointments" element={<Appointments />} />
<Route path="appointments/create" element={<CreateAppointment />} />
<Route path="appointments/calendar" element={<AppointmentsCalendar />} />

{/* Units */}
<Route path="units" element={<Units />} />
<Route path="units/create" element={<CreateUnit />} />

{/* Users*/}
<Route path="users" element={<Users />} />
<Route path="users/create" element={<CreateUser />} />
{/* Logs */}
<Route path="audit-logs" element={<AuditLogs />} />

<Route path="admissions" element={<Admissions />} />
<Route path="beds" element={<Beds />} />
<Route path="ward-view" element={<WardView />} />
<Route path="discharge" element={<Discharge />} />
<Route path="bed-analytics" element={<BedAnalytics />} />

{/* PREGNANCY */}
<Route path="maternity/pregnancies" element={<Pregnancies />} />
<Route path="maternity/pregnancies/create" element={<CreatePregnancy />} />
<Route path="maternity/pregnancies/:id/timeline" element={<PregnancyTimeline />} />
<Route path="maternity/pregnancies/:id/summary" element={<PregnancySummary />} />

{/* ANTENATAL */}
<Route path="maternity/antenatal" element={<AntenatalVisits />} />
<Route path="maternity/antenatal/create" element={<CreateAntenatalVisit />} />

{/* DELIVERY */}
<Route path="maternity/deliveries" element={<Deliveries />} />
<Route path="maternity/deliveries/create" element={<CreateDelivery />} />

{/* REFERRALS */}
<Route path="maternityLifeCycle/referrals" element={<Referrals />} />
<Route path="maternityLifeCycle/referrals/create" element={<CreateReferral />} />

{/* POSTNATAL */}
<Route path="maternityLifeCycle/postnatal" element={<PostnatalVisits />} />
<Route path="maternityLifeCycle/postnatal/create" element={<CreatePostnatalVisit />} />

{/* ABORTIONS */}
<Route path="maternityLifeCycle/abortions" element={<Abortions />} />
<Route path="maternityLifeCycle/abortions/create" element={<CreateAbortion />} />

<Route path="hospitals" element={<Hospitals />} />
<Route path="hospitals/create" element={<CreateHospital />} />
<Route path="hospitals/edit/:id" element={<EditHospital />} />
<Route path="reports" element={<Reporting />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;