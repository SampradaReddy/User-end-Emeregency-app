import { CheckCircle, Home } from 'lucide-react';

const Confirmation = ({ onReset, onNext }) => {
  return (
    <div className="flex flex-col h-full items-center justify-center p-8 gap-8">
      <div className="border-4 border-black p-8 bg-white">
        <CheckCircle size={120} strokeWidth={4} className="text-[#E53935]" />
      </div>

      <div className="text-center space-y-4">
        <h1 className="cabinet-grotesk text-4xl sm:text-5xl font-black tracking-tighter leading-none uppercase">
          HELP IS ON THE WAY
        </h1>
        <div className="bg-[#F5F5F5] border-4 border-black p-6 space-y-3">
          <p className="ibm-plex text-xl font-bold">What to do next:</p>
          <ul className="ibm-plex text-base font-medium text-left space-y-2">
            <li className="flex items-start gap-2"><span className="font-black">•</span><span>Stay calm and keep your phone nearby</span></li>
            <li className="flex items-start gap-2"><span className="font-black">•</span><span>Emergency services have been notified</span></li>
            <li className="flex items-start gap-2"><span className="font-black">•</span><span>If safe, move to a secure location</span></li>
            <li className="flex items-start gap-2"><span className="font-black">•</span><span>Wait for assistance to arrive</span></li>
          </ul>
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full flex items-center justify-center gap-3 bg-[#E53935] text-white hover:bg-black hover:text-white border-4 border-black px-6 py-6 transition-colors"
      >
        <span className="cabinet-grotesk text-2xl font-black uppercase tracking-widest">
          ADDITIONAL INFO →
        </span>
      </button>

     
    </div>
  );
};

export default Confirmation;