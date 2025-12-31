
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Legal from './pages/Legal';
import Admin from './pages/Admin';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PremiumCalculator from './components/PremiumCalculator';
import ReviewPolicy from './pages/ReviewPolicy';
import Payment from './pages/Payment';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Routes>
          {/* Admin routes don't usually show the main navbar/footer in the same way */}
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Main Site Routes */}
          <Route path="*" element={
            <>
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/calculator" element={<div className="pt-10"><PremiumCalculator /></div>} />
                  <Route path="/review-policy" element={<ReviewPolicy />} />
                  <Route path="/payment" element={<Payment />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/terms" element={<Legal title="Terms & Conditions" />} />
                  <Route path="/privacy" element={<Legal title="Privacy Policy" />} />
                </Routes>
              </main>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
