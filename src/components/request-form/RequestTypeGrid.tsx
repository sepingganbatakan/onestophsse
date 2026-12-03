import { REQUEST_TYPES } from '../../config/requestTypes';
import { RequestType } from '../../types/request';
import { CheckIcon, RequestTypeIcon } from '../common/Icons';

interface RequestTypeGridProps {
  selectedType: RequestType | null;
  onSelect: (type: RequestType) => void;
}

export function RequestTypeGrid({ selectedType, onSelect }: RequestTypeGridProps) {
  return (
    <section className="card" aria-label="Kategori Permintaan">
      <div className="card-header-row">
        <h3 className="card-title">2. Pilih Kategori Layanan</h3>
        <span className="step-pill">Tap Kartu</span>
      </div>

      <div className="type-grid" role="radiogroup" aria-label="Kategori Layanan HSSE">
        {REQUEST_TYPES.map((item) => {
          const isSelected = selectedType === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`type-tap-card ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelect(item.id)}
            >
              <div className="type-icon-wrap">
                <RequestTypeIcon type={item.id} size={24} />
              </div>
              <div className="type-text-wrap">
                <div className="type-title">{item.label}</div>
                <div className="type-desc">{item.subtitle}</div>
              </div>
              <div className="type-check" aria-hidden="true">
                {isSelected && <CheckIcon size={14} />}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
