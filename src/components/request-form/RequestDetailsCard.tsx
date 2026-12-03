import { getRequestTypeMeta } from '../../config/requestTypes';
import { RequestType, UrgencyLevel } from '../../types/request';
import { UrgencyControl } from './UrgencyControl';

interface RequestDetailsCardProps {
  requestType: RequestType;
  itemName: string;
  quantity: number;
  urgency: UrgencyLevel;
  notes: string;
  errors: {
    itemName?: string;
    quantity?: string;
  };
  onChangeItemName: (val: string) => void;
  onChangeQuantity: (val: number) => void;
  onChangeUrgency: (val: UrgencyLevel) => void;
  onChangeNotes: (val: string) => void;
}

export function RequestDetailsCard({
  requestType,
  itemName,
  quantity,
  urgency,
  notes,
  errors,
  onChangeItemName,
  onChangeQuantity,
  onChangeUrgency,
  onChangeNotes,
}: RequestDetailsCardProps) {
  const meta = getRequestTypeMeta(requestType);

  return (
    <section className="card" aria-label="Detail Permintaan">
      <div className="card-header-row">
        <h3 className="card-title">3. Detail {meta.label}</h3>
        <span className="step-pill">Langkah Akhir</span>
      </div>

      <div className="form-stack">
        <div className="field-group">
          <label className="field-label" htmlFor="request-item-name">
            Nama Item / Layanan<span className="field-required">*</span>
          </label>
          {meta.suggestions.length > 0 && (
            <div className="chip-scroll" aria-label="Saran cepat">
              {meta.suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className={`suggestion-chip ${itemName === suggestion ? 'active' : ''}`}
                  onClick={() => onChangeItemName(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
          <input
            id="request-item-name"
            type="text"
            className={`input-control ${errors.itemName ? 'has-error' : ''}`}
            placeholder={meta.itemPlaceholder}
            value={itemName}
            onChange={(e) => onChangeItemName(e.target.value)}
          />
          {errors.itemName && <span className="field-error-text">{errors.itemName}</span>}
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="request-quantity">
            Jumlah<span className="field-required">*</span>
          </label>
          <div className="qty-stepper">
            <button
              type="button"
              className="qty-btn"
              onClick={() => onChangeQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              aria-label="Kurangi jumlah"
            >
              −
            </button>
            <input
              id="request-quantity"
              type="number"
              inputMode="numeric"
              min={1}
              max={100000}
              className={`input-control qty-input ${errors.quantity ? 'has-error' : ''}`}
              value={quantity}
              onChange={(e) => {
                const parsed = parseInt(e.target.value, 10);
                onChangeQuantity(Number.isNaN(parsed) ? 1 : Math.max(1, parsed));
              }}
            />
            <button
              type="button"
              className="qty-btn"
              onClick={() => onChangeQuantity(quantity + 1)}
              aria-label="Tambah jumlah"
            >
              +
            </button>
          </div>
          {errors.quantity && <span className="field-error-text">{errors.quantity}</span>}
        </div>

        <div className="field-group">
          <span className="field-label">
            Tingkat Urgensi<span className="field-required">*</span>
          </span>
          <UrgencyControl value={urgency} onChange={onChangeUrgency} />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="request-notes">
            Catatan Tambahan (Opsional)
          </label>
          <textarea
            id="request-notes"
            className="textarea-control"
            placeholder="Ukuran, lokasi pengantaran, nomor proyek, atau keterangan lain..."
            value={notes}
            onChange={(e) => onChangeNotes(e.target.value)}
            maxLength={1000}
          />
        </div>
      </div>
    </section>
  );
}
