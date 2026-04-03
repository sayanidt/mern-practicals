import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PatientAdmit from './pages/PatientAdmit/PatientAdmit';
import InPatient from './pages/PatientAdmit/InPatient';
import OutPatient from './pages/PatientAdmit/OutPatient';
import Doctors from './pages/Doctors';
import MedicalServices from './pages/MedicalServices/MedicalServices';
import Ophthalmology from './pages/MedicalServices/Ophthalmology';
import Orthopedic from './pages/MedicalServices/Orthopedic';
import Neuro from './pages/MedicalServices/Neuro';
import ContactUs from './pages/ContactUs';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Nested: Patient Admit */}
          <Route path="/patient-admit" element={<PatientAdmit />}>
            <Route path="in-patient" element={<InPatient />} />
            <Route path="out-patient" element={<OutPatient />} />
          </Route>

          <Route path="/doctors" element={<Doctors />} />

          {/* Nested: Medical Services */}
          <Route path="/medical-services" element={<MedicalServices />}>
            <Route path="ophthalmology" element={<Ophthalmology />} />
            <Route path="orthopedic" element={<Orthopedic />} />
            <Route path="neuro" element={<Neuro />} />
          </Route>

          <Route path="/contact" element={<ContactUs />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
