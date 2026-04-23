import { AlertCircle, AlertTriangle } from 'lucide-react';

const SeveritySelection = ({ reportData, onSubmit }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="bg-[#E53935] text-white p-6 border-b-4 border-black">
        <h1 className="cabinet-grotesk text-3xl sm:text-4xl font-black tracking-tighter leading-none uppercase">
          HOW SEVERE?
        </h1>
        <p className="ibm-plex text-base font-medium mt-2">Select the urgency level</p>
      </div>

      <div className="flex-1 flex flex-col">
        <button
          onClick={() => onSubmit('major')}
          className="flex-1 bg-[#E53935] hover:bg-[#B71C1C] text-white border-b-4 border-black flex flex-col items-center justify-center gap-6 p-8 transition-colors"
        >
          <AlertCircle size={80} strokeWidth={4} />
          <div className="text-center">
            <div className="cabinet-grotesk text-4xl sm:text-5xl font-black uppercase">MAJOR</div>
            <div className="ibm-plex text-xl font-bold mt-2 uppercase">LIFE THREATENING</div>
            <div className="ibm-plex text-base mt-3 opacity-90">Immediate response required</div>
          </div>
        </button>

        <button
          onClick={() => onSubmit('minor')}
          className="flex-1 bg-[#FFC107] hover:bg-[#FFA000] text-black flex flex-col items-center justify-center gap-6 p-8 transition-colors"
        >
          <AlertTriangle size={80} strokeWidth={4} />
          <div className="text-center">
            <div className="cabinet-grotesk text-4xl sm:text-5xl font-black uppercase">MINOR</div>
            <div className="ibm-plex text-xl font-bold mt-2 uppercase">NEEDS ASSISTANCE</div>
            <div className="ibm-plex text-base mt-3">Help required but not critical</div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default SeveritySelection;