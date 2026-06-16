import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import GetInvolved from './pages/GetInvolved';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/get-involved" element={<GetInvolved />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <div className="w-full text-center py-[10px] text-[13px] bg-[#F1F5F9] text-[#6B7280]">
          Designed & Developed by{' '}
          <a
            href="mailto:biztechresourceanalyst@gmail.com"
            className="font-semibold underline cursor-pointer transition-colors text-[#00B4D8] hover:text-[#33c9ea]"
          >
            BizTech Resource Analyst
          </a>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
