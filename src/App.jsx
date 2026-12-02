import { useCallback, useEffect, useRef, useState } from 'react';
import CalmPauseWidget from './components/CalmPauseWidget';
import DevelopmentStagesSection from './components/DevelopmentStagesSection';
import DirectorySection from './components/DirectorySection';
import FloatingDock from './components/FloatingDock';
import Footer from './components/Footer';
import HabitsAndCommunicationSection from './components/HabitsAndCommunicationSection';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import RegistrationSection from './components/RegistrationSection';
import ResourceModal from './components/ResourceModal';
import ResponsibilityAndMythsSection from './components/ResponsibilityAndMythsSection';
import ServiceModal from './components/ServiceModal';
import ThermometerSection from './components/ThermometerSection';
import Toast from './components/Toast';
import ToolboxSection from './components/ToolboxSection';
import { RESOURCES_CONTENT } from './data/vincoraData';

export default function App() {
  const [calmOpen, setCalmOpen] = useState(false);
  const [resourceModalKey, setResourceModalKey] = useState(null);
  const [serviceModalKey, setServiceModalKey] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState(null);

  const toastTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 5000);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (calmOpen) setCalmOpen(false);
        if (resourceModalKey) setResourceModalKey(null);
        if (serviceModalKey) setServiceModalKey(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [calmOpen, resourceModalKey, serviceModalKey]);

  const handleCopyNumber = useCallback(
    (num, label, buttonKey) => {
      const markCopied = () => {
        setCopiedKey(buttonKey);
        clearTimeout(copyTimerRef.current);
        copyTimerRef.current = setTimeout(() => {
          setCopiedKey(null);
        }, 2200);
        showToast(`Copiado: ${num} (${label}) al portapapeles.`);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(num)
          .then(markCopied)
          .catch(() => {
            const tempInput = document.createElement('input');
            tempInput.value = num;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            markCopied();
          });
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = num;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        markCopied();
      }
    },
    [showToast]
  );

  const handleDownloadResource = useCallback(
    (key) => {
      const res = RESOURCES_CONTENT[key];
      if (!res) return;
      const blob = new Blob([res.content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = res.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setResourceModalKey(null);
      showToast(`Descargando "${res.title}" de VinCora.`);
    },
    [showToast]
  );

  return (
    <>
      {/* FONDO AURORA LUMINOSO */}
      <div className="aurora-canvas" aria-hidden="true">
        <div className="aurora-orb absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-purple-200/45 blur-3xl" />
        <div
          className="aurora-orb absolute top-1/4 -right-24 w-[460px] h-[460px] rounded-full bg-emerald-100/55 blur-3xl"
          style={{ animationDelay: '-4s' }}
        />
        <div
          className="aurora-orb absolute bottom-1/4 left-1/3 w-[380px] h-[380px] rounded-full bg-orange-100/50 blur-3xl"
          style={{ animationDelay: '-8s' }}
        />
      </div>

      <FloatingDock />
      <CalmPauseWidget isOpen={calmOpen} onOpen={() => setCalmOpen(true)} onClose={() => setCalmOpen(false)} />
      <Header />

      <main>
        <HeroSection />
        <HabitsAndCommunicationSection onDownloadResource={handleDownloadResource} />
        <ThermometerSection />
        <ResponsibilityAndMythsSection onShowToast={showToast} />
        <DevelopmentStagesSection />
        <RegistrationSection onShowToast={showToast} />
        <DirectorySection
          copiedKey={copiedKey}
          onCopyNumber={handleCopyNumber}
          onOpenServiceModal={(key) => setServiceModalKey(key)}
        />
        <ToolboxSection
          onPreviewResource={(key) => setResourceModalKey(key)}
          onDownloadResource={handleDownloadResource}
        />
      </main>

      <Footer />

      <ResourceModal
        resourceKey={resourceModalKey}
        onClose={() => setResourceModalKey(null)}
        onDownload={handleDownloadResource}
      />
      <ServiceModal
        serviceKey={serviceModalKey}
        copiedKey={copiedKey}
        onCopyNumber={handleCopyNumber}
        onClose={() => setServiceModalKey(null)}
      />
      <Toast message={toastMessage} />
    </>
  );
}

