/**
 * Department picker configuration.
 * Switch `pickerMode` between `'sheet'` (scrollable mobile bottom-sheet list)
 * and `'dropdown'` (native `<select>` dropdown).
 */
export type DepartmentPickerMode = 'sheet' | 'dropdown';

export const DEPARTMENT_CONFIG: {
  pickerMode: DepartmentPickerMode;
  otherOptionValue: string;
  options: string[];
} = {
  pickerMode: 'sheet',
  otherOptionValue: '__OTHER__',
  options: [
    'HSSE',
    'Operations & Production',
    'Maintenance & Reliability',
    'Engineering & Project',
    'Supply Chain & Logistics',
    'Marine & Terminal',
    'Quality Assurance / Lab',
    'General Affairs & Security',
    'Human Capital & Finance',
  ],
};
