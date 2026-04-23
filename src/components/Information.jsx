import { useState } from 'react';

const Information = ({ onNext, onSkip }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    contactNumber: '',
    emergencyContactName: '',
    emergencyContactNumber: '',
    additionalDetails: ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="bg-[#E53935] p-6 pb-5">
        <h1 className="cabinet-grotesk text-3xl font-black tracking-tight leading-none uppercase text-white">
          Additional Info
        </h1>
        <p className="ibm-plex text-xs font-bold tracking-widest uppercase text-white/70 mt-1">
          Optional — Helps Emergency Services
        </p>
      </div>

      <div className="h-1 bg-black w-full shrink-0" />

      <div className="bg-[#E53935] flex-1 p-6 flex flex-col gap-6">
        <div>
          <p className="ibm-plex text-xs font-bold tracking-widest uppercase text-white mb-2">Your Details</p>
          <div className="border-t border-white/30 mb-4" />
          <div className="flex flex-col gap-3">
            <div>
              <label className="ibm-plex text-xs font-bold tracking-widest uppercase text-white/80 block mb-1">Full Name</label>
              <input
                type="text"
                placeholder="e.g. John Smith"
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                className="w-full bg-white border-2 border-black/10 rounded-lg px-4 py-3 text-base text-gray-700 outline-none ibm-plex placeholder:text-gray-400"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="ibm-plex text-xs font-bold tracking-widest uppercase text-white/80 block mb-1">Age</label>
                <input
                  type="text"
                  placeholder="e.g. 32"
                  value={formData.age}
                  onChange={(e) => handleChange('age', e.target.value)}
                  className="w-full bg-white border-2 border-black/10 rounded-lg px-4 py-3 text-base text-gray-700 outline-none ibm-plex placeholder:text-gray-400"
                />
              </div>
              <div>
                <label className="ibm-plex text-xs font-bold tracking-widest uppercase text-white/80 block mb-1">Contact No.</label>
                <input
                  type="text"
                  placeholder="+91 XXXXX"
                  value={formData.contactNumber}
                  onChange={(e) => handleChange('contactNumber', e.target.value)}
                  className="w-full bg-white border-2 border-black/10 rounded-lg px-4 py-3 text-base text-gray-700 outline-none ibm-plex placeholder:text-gray-400"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="ibm-plex text-xs font-bold tracking-widest uppercase text-white mb-2">Emergency Contact</p>
          <div className="border-t border-white/30 mb-4" />
          <div className="flex flex-col gap-3">
            <div>
              <label className="ibm-plex text-xs font-bold tracking-widest uppercase text-white/80 block mb-1">Contact Name</label>
              <input
                type="text"
                placeholder="e.g. Jane Smith"
                value={formData.emergencyContactName}
                onChange={(e) => handleChange('emergencyContactName', e.target.value)}
                className="w-full bg-white border-2 border-black/10 rounded-lg px-4 py-3 text-base text-gray-700 outline-none ibm-plex placeholder:text-gray-400"
              />
            </div>
            <div>
              <label className="ibm-plex text-xs font-bold tracking-widest uppercase text-white/80 block mb-1">Contact Number</label>
              <input
                type="text"
                placeholder="+91 XXXXX"
                value={formData.emergencyContactNumber}
                onChange={(e) => handleChange('emergencyContactNumber', e.target.value)}
                className="w-full bg-white border-2 border-black/10 rounded-lg px-4 py-3 text-base text-gray-700 outline-none ibm-plex placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>

        <div>
          <p className="ibm-plex text-xs font-bold tracking-widest uppercase text-white mb-2">Emergency Details</p>
          <div className="border-t border-white/30 mb-4" />
          <div>
            <label className="ibm-plex text-xs font-bold tracking-widest uppercase text-white/80 block mb-1">Additional Information</label>
            <textarea
              placeholder="Describe anything else that may help emergency services..."
              rows={4}
              value={formData.additionalDetails}
              onChange={(e) => handleChange('additionalDetails', e.target.value)}
              className="w-full bg-white border-2 border-black/10 rounded-lg px-4 py-3 text-base text-gray-700 outline-none resize-none ibm-plex placeholder:text-gray-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-auto pb-2">
          <button onClick={onSkip} className="cabinet-grotesk text-sm font-black uppercase tracking-widest border-2 border-white/70 text-white py-4 hover:bg-white hover:text-[#E53935] transition-colors">Skip</button>
          <button onClick={() => onNext(formData)} className="cabinet-grotesk text-sm font-black uppercase tracking-widest bg-white/15 border-2 border-white text-white py-4 hover:bg-white hover:text-[#E53935] transition-colors">Submit →</button>
        </div>
      </div>
    </div>
  );
};

export default Information;