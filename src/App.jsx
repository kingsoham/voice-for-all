import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { VoiceProvider } from './context/VoiceContext';
import Navbar from './components/ui/Navbar';
import Home from './pages/Home';
import ImageVoice from './pages/ImageVoice';
import TranslateVoice from './pages/TranslateVoice';
import MentalSupport from './pages/MentalSupport';

export default function App() {
  return (
    <VoiceProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/image-voice" element={<ImageVoice />} />
          <Route path="/translate-voice" element={<TranslateVoice />} />
          <Route path="/mental-support" element={<MentalSupport />} />
        </Routes>
      </BrowserRouter>
    </VoiceProvider>
  );
}
