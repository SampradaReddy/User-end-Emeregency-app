import { useState, useEffect } from 'react';
import { AlertCircle, ChevronRight, Loader } from 'lucide-react';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const getFirstAidSteps = async ({ emergencyType, severity, location, additionalDetails }) => {
  const prompt = `You are an emergency first-aid assistant in a hotel. A distress call was just reported.
 
Emergency Type: ${emergencyType || 'unknown'}
Severity: ${severity || 'unknown'}
Location: ${location || 'unknown area'}
Additional Details: ${additionalDetails || 'none provided'}
 
Give exactly 4 immediate first-aid steps a bystander should follow RIGHT NOW while help is on the way.
Rules:
- Each step must be short (max 12 words)
- Start each step with an action verb
- Be specific to the emergency type
- No numbering, no bullet symbols, just the text
 
Respond ONLY with a JSON array of 4 strings:
["Step one here", "Step two here", "Step three here", "Step four here"]`;
 
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 300 }
      })
    }
  );
  const data = await response.json();
  const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  const cleaned = raw.replace(/```json|```/g, '').trim();
  return JSON.parse(cleaned);
};
 
const FALLBACKS = {
  medical: ['Call hotel reception immediately', 'Do not move the injured person', 'Keep them warm and conscious', 'Clear the area of bystanders'],
  fire:    ['Activate nearest fire alarm now', 'Evacuate via staircase, not elevator', 'Stay low to the floor', 'Do not re-enter the building'],
  crime:   ['Move to a safe locked room', 'Do not confront the individual', 'Stay silent and stay hidden', 'Wait for security confirmation'],
  death:   ['Do not touch anything around body', 'Clear the area immediately', 'Stay on the line with reception', 'Note exact location and time'],
};
 
const FirstAidSuggestion = ({ reportData = {}, onNext }) => {
  const {
    issueType = 'medical',
    severity = 'major',
    address = 'unknown location',
    additionalDetails = ''
  } = reportData;
 
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleSteps, setVisibleSteps] = useState([]);
  const [showButton, setShowButton] = useState(false);
  const [error, setError] = useState(false);
 
  useEffect(() => {
    const fetchSteps = async () => {
      try {
        const result = await getFirstAidSteps({
          emergencyType: issueType,
          severity,
          location: address,
          additionalDetails,
        });
        if (!result || result.length === 0) throw new Error('empty');
        setSteps(result);
      } catch (err) {
        console.error('Gemini error:', err);
        setError(true);
        setSteps(FALLBACKS[issueType] || FALLBACKS.medical);
      } finally {
        setLoading(false);
      }
    };
    fetchSteps();
  }, []);
 
  useEffect(() => {
    if (loading || steps.length === 0) return;
    steps.forEach((_, i) => {
      setTimeout(() => setVisibleSteps(prev => [...prev, i]), i * 370);
    });
    setTimeout(() => setShowButton(true), steps.length * 370 + 300);
  }, [loading, steps]);
 
  const issueLabel = {
    medical: 'INJURY', fire: 'FIRE', crime: 'CRIME', death: 'DEATH'
  }[issueType] || issueType?.toUpperCase() || 'EMERGENCY';
 
  const severityBadge = severity === 'major'
    ? 'bg-white text-[#E53935]'
    : 'bg-[#FFC107] text-black';
 
  return (
    <div className="flex flex-col h-full bg-[#E53935] overflow-hidden">
 
      {/* HEADER */}
      <div className="bg-[#E53935] text-white p-6 border-b-4 border-black shrink-0">
        <div className="flex items-center gap-2 mb-1">
          <AlertCircle size={16} strokeWidth={3} className="text-white" />
          <span className="ibm-plex text-xs font-bold tracking-widest uppercase text-white/65">
            AI First Aid Guide
          </span>
        </div>
        <h1 className="cabinet-grotesk text-4xl font-black tracking-tight leading-none uppercase text-white">
          DO THIS NOW
        </h1>
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <span className="ibm-plex text-xs font-bold uppercase px-2 py-1 bg-black text-white">
            {issueLabel}
          </span>
          <span className={`ibm-plex text-xs font-bold uppercase px-2 py-1 ${severityBadge}`}>
            {severity?.toUpperCase()}
          </span>
          <span className="ibm-plex text-xs font-bold uppercase text-white/50 truncate">
            {address}
          </span>
        </div>
      </div>
 
      {/* BODY */}
      <div className="flex-1 flex flex-col p-5 gap-3 overflow-y-auto bg-[#E53935]">
        {loading ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <div style={{ animation: 'spin 0.9s linear infinite' }}>
              <Loader size={48} strokeWidth={3} className="text-white" />
            </div>
            <p className="ibm-plex text-sm font-bold tracking-widest uppercase text-white/80">
              Analyzing emergency...
            </p>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        ) : (
          <>
            <p className="ibm-plex text-xs font-bold uppercase tracking-widest text-white/60">
              {error ? 'Standard protocol' : 'AI-generated steps'} — while help arrives:
            </p>
 
            {steps.map((step, i) => (
              <div
                key={i}
                style={{
                  opacity: visibleSteps.includes(i) ? 1 : 0,
                  transform: visibleSteps.includes(i) ? 'translateY(0)' : 'translateY(12px)',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                }}
              >
                <div className="flex items-stretch border-4 border-black">
                  <div className="bg-black text-white w-12 shrink-0 flex items-center justify-center">
                    <span className="cabinet-grotesk text-xl font-black">{i + 1}</span>
                  </div>
                  <div className="bg-white flex-1 px-4 py-3">
                    <p className="ibm-plex text-sm font-bold text-black leading-snug">{step}</p>
                  </div>
                </div>
              </div>
            ))}
 
            {visibleSteps.length === steps.length && (
              <p
                style={{ opacity: showButton ? 1 : 0, transition: 'opacity 0.4s ease' }}
                className="ibm-plex text-xs text-white/40 text-center mt-1"
              >
                These steps do not replace professional medical advice.
              </p>
            )}
          </>
        )}
      </div>
 
      {/* CTA */}
      <div
        className="p-5 bg-[#E53935] border-t-4 border-black shrink-0"
        style={{
          opacity: showButton ? 1 : 0,
          transform: showButton ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.5s ease, transform 0.5s ease',
          pointerEvents: showButton ? 'auto' : 'none',
        }}
      >
        <button
          onClick={onNext}
          className="w-full flex items-center justify-between bg-black text-white border-4 border-black px-6 py-5 hover:bg-white hover:text-black transition-colors group"
        >
          <span className="cabinet-grotesk text-xl font-black uppercase tracking-widest">
            HELP IS ON THE WAY
          </span>
          <ChevronRight size={26} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
 
    </div>
  );
};
 
export default FirstAidSuggestion;