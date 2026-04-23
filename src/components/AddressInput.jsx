import { useState } from 'react';
import { MapPin } from 'lucide-react';

const locations = [
  "1st Floor - Reception",
  "2nd Floor - Room 201-220",
  "3rd Floor - Room 301-320",
  "4th Floor - Room 401-420",
  "5th Floor - Penthouse Suite",
  "Basement - Parking",
  "Dining Hall - Main Restaurant",
  "Dining Hall - Private Dining",
  "Swimming Pool - Rooftop",
  "Swimming Pool - Indoor",
  "Gym & Fitness Center",
  "Spa & Wellness Center",
  "Conference Room A",
  "Conference Room B",
  "Lobby - Main Entrance",
  "Bar & Lounge",
  "Kids Play Area",
  "Rooftop Terrace",
];

const AddressInput = ({ onNext }) => {
  const [address, setAddress] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  const handleInput = (e) => {
    const val = e.target.value;
    setAddress(val);
    if (!val.trim()) { setSuggestions([]); return; }
    const filtered = locations.filter(l =>
      l.toLowerCase().includes(val.toLowerCase())
    ).slice(0, 5);
    setSuggestions(filtered);
  };

  const selectItem = (val) => {
    setAddress(val);
    setSuggestions([]);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="bg-[#E53935] text-white p-6 border-b-4 border-black">
        <h1 className="cabinet-grotesk text-3xl sm:text-4xl font-black uppercase">
          WHERE ARE YOU?
        </h1>
      </div>

      <div className="flex-1 flex flex-col p-6 gap-2 justify-center bg-[#E53935]">
        <label className="block text-sm font-bold uppercase text-white mb-1 flex items-center gap-2">
          <MapPin size={16} strokeWidth={3} />
          HOTEL NAME / ROOM NUMBER
        </label>
        <div className="relative">
          <input
            type="text"
            value={address}
            onChange={handleInput}
            placeholder="Start typing your location..."
            className="h-20 text-2xl px-6 border-4 border-black bg-white w-full font-bold"
            autoComplete="off"
            autoFocus
          />
          {suggestions.length > 0 && (
            <div className="absolute left-0 right-0 bg-white border-4 border-black border-t-0 z-10">
              {suggestions.map((s) => {
                const idx = s.toLowerCase().indexOf(address.toLowerCase());
                const before = s.slice(0, idx);
                const match = s.slice(idx, idx + address.length);
                const after = s.slice(idx + address.length);
                return (
                  <div
                    key={s}
                    onClick={() => selectItem(s)}
                    className="px-6 py-4 text-lg font-bold border-b-2 border-gray-100 cursor-pointer hover:bg-[#E53935] hover:text-white"
                  >
                    {before}
                    <span className="text-[#E53935]">{match}</span>
                    {after}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="p-6 bg-[#E53935]">
        <button
          onClick={() => address.trim() && onNext(address)}
          disabled={!address.trim()}
          className="w-full bg-black text-white border-4 border-[#E53935] px-6 py-6 disabled:opacity-50"
        >
          <span className="cabinet-grotesk text-2xl font-black uppercase">NEXT</span>
        </button>
      </div>
    </div>
  );
};

export default AddressInput;

