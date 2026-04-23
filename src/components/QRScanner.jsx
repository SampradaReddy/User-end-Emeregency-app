import { useState } from 'react';
import { QrCode, Camera } from 'lucide-react';

const QRScanner = ({ onScanComplete }) => {
  const [scanning, setScanning] = useState(false);

  const startScanning = () => {
    setScanning(true);
    setTimeout(() => {
      onScanComplete("DEMO-QR-CODE-123");
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="bg-[#E53935] text-white p-6 border-b-4 border-black">
        <h1 className="cabinet-grotesk text-4xl font-black uppercase">EMERGENCY</h1>
        <p className="ibm-plex text-xl mt-2">Scan QR Code to Report</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-6 p-6 bg-[#E53935]">
        {!scanning ? (
          <>
            <div className="border-4 border-black p-8 bg-[#F5F5F5]">
              <QrCode size={120} className="text-[#E53935]" />
            </div>
            <button
              onClick={startScanning}
              className="w-full flex items-center justify-center gap-3 bg-black text-white border-4 border-black px-6 py-6"
            >
              <Camera size={32} strokeWidth={3} />
              <span className="cabinet-grotesk text-2xl font-black uppercase">
                SCAN QR CODE
              </span>
            </button>
          </>
        ) : (
          <div className="cabinet-grotesk text-2xl font-bold uppercase">
            Scanning...
          </div>
        )}
      </div>
    </div>
  );
};

export default QRScanner;
