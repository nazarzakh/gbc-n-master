import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import homePage from './components/homePage/homePage';
import Footer from './components/footer/footer';
import Header from './components/header/header';
import GbcSt from './components/gbcSt/gbcSt';

function AppContent() {

  return (
    <div className="app-wrapper">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<homePage />} />
          <Route path="/gbc-st" element={<GbcSt />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;