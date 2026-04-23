import { useState } from 'react';
import { Siren, Flame, Cross, AlertTriangle } from 'lucide-react';

const IssueSelection = ({ onNext }) => {
  const [selectedIssue, setSelectedIssue] = useState('');

  const issues = [
    { id: 'crime', label: 'CRIME', icon: Siren },
    { id: 'medical', label: 'INJURY', icon: Cross },
    { id: 'fire', label: 'FIRE', icon: Flame },
    { id: 'death', label: 'DEATH', icon: AlertTriangle }
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="bg-[#E53935] text-white p-6 border-b-4 border-black">
        <h1 className="cabinet-grotesk text-3xl sm:text-4xl font-black tracking-tighter leading-none uppercase">
          WHAT IS THE EMERGENCY?
        </h1>
      </div>

      <div className="flex-1 flex flex-col p-6 gap-6 overflow-y-auto bg-[#E53935]">
        <div className="grid grid-cols-2 gap-4">
          {issues.map((issue) => {
            const Icon = issue.icon;
            const isSelected = selectedIssue === issue.id;
            return (
              <button
                key={issue.id}
                onClick={() => setSelectedIssue(issue.id)}
                className={`border-4 border-black p-6 transition-colors cursor-pointer flex flex-col items-center justify-center gap-4 aspect-square ${
                  isSelected ? 'bg-black text-white' : 'bg-white hover:bg-black hover:text-white'
                }`}
              >
                <Icon size={48} strokeWidth={3} className="text-[#E53935]" />
                <span className="cabinet-grotesk text-xl font-black uppercase tracking-wider">
                  {issue.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6 bg-[#E53935]">
        <button
          onClick={() => onNext(selectedIssue)}
          disabled={!selectedIssue}
          className="w-full flex items-center justify-center gap-3 bg-black text-white border-4 border-[#E53935] px-6 py-6 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="cabinet-grotesk text-2xl font-black uppercase tracking-widest">
            NEXT
          </span>
        </button>
      </div>
    </div>
  );
};

export default IssueSelection;