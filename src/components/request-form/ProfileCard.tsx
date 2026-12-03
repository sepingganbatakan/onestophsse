import { useState } from 'react';
import { DEPARTMENT_CONFIG } from '../../config/departments';
import { UserProfile } from '../../types/request';
import { CheckIcon, ChevronDownIcon } from '../common/Icons';

interface ProfileCardProps {
  profile: UserProfile;
  isEditing: boolean;
  isComplete: boolean;
  errors: {
    name?: string;
    department?: string;
    whatsAppNumber?: string;
  };
  onChange: (next: UserProfile) => void;
  onEdit: () => void;
  onSaveAndCollapse: () => void;
}

export function ProfileCard({
  profile,
  isEditing,
  isComplete,
  errors,
  onChange,
  onEdit,
  onSaveAndCollapse,
}: ProfileCardProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const isCustomDept =
    profile.department.length > 0 && !DEPARTMENT_CONFIG.options.includes(profile.department);
  const [customMode, setCustomMode] = useState(isCustomDept);

  const handleFieldChange = (field: keyof UserProfile, value: string) => {
    onChange({
      ...profile,
      [field]: value,
    });
  };

  const handleSelectDepartment = (value: string) => {
    if (value === DEPARTMENT_CONFIG.otherOptionValue) {
      setCustomMode(true);
      handleFieldChange('department', '');
    } else {
      setCustomMode(false);
      handleFieldChange('department', value);
    }
    setSheetOpen(false);
  };

  if (!isEditing && isComplete) {
    return (
      <section className="card" aria-label="Profil Pemohon">
        <div className="card-header-row" style={{ marginBottom: 8 }}>
          <h3 className="card-title">Profil Pemohon</h3>
          <span className="step-pill">Tersimpan</span>
        </div>
        <div className="profile-summary-box">
          <div className="profile-summary-info">
            <span className="profile-name">{profile.name}</span>
            <span className="profile-meta">
              {profile.department} • WA {profile.whatsAppNumber}
            </span>
          </div>
          <button type="button" className="btn-link-action" onClick={onEdit}>
            Ubah
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="card" aria-label="Data Pemohon">
      <div className="card-header-row">
        <h3 className="card-title">1. Data Pemohon</h3>
        <span className="step-pill">Diisi Sekali</span>
      </div>

      <div className="form-stack">
        <div className="field-group">
          <label className="field-label" htmlFor="profile-name">
            Nama Lengkap<span className="field-required">*</span>
          </label>
          <input
            id="profile-name"
            type="text"
            className={`input-control ${errors.name ? 'has-error' : ''}`}
            placeholder="Contoh: Budi Santoso"
            value={profile.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            autoComplete="name"
          />
          {errors.name && <span className="field-error-text">{errors.name}</span>}
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="profile-department">
            Departemen / Bagian<span className="field-required">*</span>
          </label>

          {DEPARTMENT_CONFIG.pickerMode === 'dropdown' ? (
            <select
              id="profile-department"
              className={`select-control ${errors.department ? 'has-error' : ''}`}
              value={
                customMode
                  ? DEPARTMENT_CONFIG.otherOptionValue
                  : DEPARTMENT_CONFIG.options.includes(profile.department)
                    ? profile.department
                    : ''
              }
              onChange={(e) => handleSelectDepartment(e.target.value)}
            >
              <option value="">-- Pilih Departemen --</option>
              {DEPARTMENT_CONFIG.options.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
              <option value={DEPARTMENT_CONFIG.otherOptionValue}>Lainnya (ketik manual)...</option>
            </select>
          ) : (
            <button
              id="profile-department"
              type="button"
              className={`picker-trigger ${errors.department ? 'has-error' : ''}`}
              onClick={() => setSheetOpen(true)}
            >
              <span className={profile.department || customMode ? '' : 'picker-placeholder'}>
                {customMode
                  ? 'Lainnya (isi manual di bawah)'
                  : profile.department || '-- Pilih Departemen --'}
              </span>
              <ChevronDownIcon size={18} />
            </button>
          )}

          {customMode && (
            <input
              type="text"
              className={`input-control ${errors.department ? 'has-error' : ''}`}
              placeholder="Ketik nama departemen Anda"
              value={profile.department}
              onChange={(e) => handleFieldChange('department', e.target.value)}
              aria-label="Nama departemen manual"
            />
          )}

          {errors.department && <span className="field-error-text">{errors.department}</span>}
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="profile-whatsapp">
            Nomor WhatsApp<span className="field-required">*</span>
          </label>
          <input
            id="profile-whatsapp"
            type="tel"
            inputMode="tel"
            className={`input-control ${errors.whatsAppNumber ? 'has-error' : ''}`}
            placeholder="Contoh: 081234567890"
            value={profile.whatsAppNumber}
            onChange={(e) => handleFieldChange('whatsAppNumber', e.target.value)}
            autoComplete="tel"
          />
          <span className="field-hint">
            Notifikasi persetujuan & pengiriman akan dikirim ke nomor ini.
          </span>
          {errors.whatsAppNumber && (
            <span className="field-error-text">{errors.whatsAppNumber}</span>
          )}
        </div>

        {isComplete && (
          <button type="button" className="btn-secondary" onClick={onSaveAndCollapse}>
            Simpan & Tutup Profil
          </button>
        )}
      </div>

      {sheetOpen && (
        <div
          className="sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Pilih Departemen"
          onClick={() => setSheetOpen(false)}
        >
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-handle" />
            <div className="sheet-header">
              <h4 className="card-title">Pilih Departemen</h4>
              <button type="button" className="btn-link-action" onClick={() => setSheetOpen(false)}>
                Tutup
              </button>
            </div>
            <div className="sheet-list">
              {DEPARTMENT_CONFIG.options.map((dept) => {
                const selected = !customMode && profile.department === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    className={`sheet-option ${selected ? 'selected' : ''}`}
                    onClick={() => handleSelectDepartment(dept)}
                  >
                    <span>{dept}</span>
                    {selected && <CheckIcon size={18} />}
                  </button>
                );
              })}
              <button
                type="button"
                className={`sheet-option ${customMode ? 'selected' : ''}`}
                onClick={() => handleSelectDepartment(DEPARTMENT_CONFIG.otherOptionValue)}
              >
                <span>Lainnya (ketik manual)</span>
                {customMode && <CheckIcon size={18} />}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
