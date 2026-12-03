import { UrgencyLevel } from '../../types/request';

interface UrgencyControlProps {
  value: UrgencyLevel;
  onChange: (value: UrgencyLevel) => void;
}

const URGENCY_OPTIONS: { value: UrgencyLevel; label: string; activeClass: string }[] = [
  { value: 'Normal', label: 'Normal', activeClass: 'active-normal' },
  { value: 'Urgent', label: 'Mendesak', activeClass: 'active-urgent' },
  { value: 'Critical', label: 'Kritis', activeClass: 'active-critical' },
];

export function UrgencyControl({ value, onChange }: UrgencyControlProps) {
  return (
    <div className="segmented-control" role="radiogroup" aria-label="Tingkat Urgensi">
      {URGENCY_OPTIONS.map((option) => {
        const isActive = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            className={`segment-btn ${isActive ? option.activeClass : ''}`}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
