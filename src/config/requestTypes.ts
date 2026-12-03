import { RequestType } from '../types/request';

export interface RequestTypeOption {
  id: RequestType;
  label: string;
  subtitle: string;
  itemPlaceholder: string;
  suggestions: string[];
}

/**
 * Data-driven request type tap cards.
 * Add new entries here to introduce additional HSSE service categories in the future.
 */
export const REQUEST_TYPES: RequestTypeOption[] = [
  {
    id: 'PPE',
    label: 'APD (PPE)',
    subtitle: 'Helm, sepatu safety, rompi, sarung tangan, kacamata',
    itemPlaceholder: 'Contoh: Helm Safety Putih / Sepatu Safety No. 42',
    suggestions: ['Helm Safety', 'Sepatu Safety', 'Sarung Tangan', 'Kacamata Safety', 'Rompi Reflektif'],
  },
  {
    id: 'Document',
    label: 'Dokumen HSSE',
    subtitle: 'JSA, PTW, MSDS, SOP, sertifikat & induksi',
    itemPlaceholder: 'Contoh: Izin Kerja Panas (Hot Work Permit)',
    suggestions: ['Permit to Work (PTW)', 'JSA Template', 'MSDS Bahan Kimia', 'Kartu Induksi HSSE'],
  },
  {
    id: 'Other',
    label: 'Lainnya',
    subtitle: 'Inspeksi area, APAR, P3K, atau layanan HSSE lainnya',
    itemPlaceholder: 'Contoh: Pengisian Ulang Kotak P3K / Cek APAR',
    suggestions: ['Isi Ulang P3K', 'Inspeksi APAR', 'Rambu Keselamatan', 'Gas Detector Check'],
  },
];

export function getRequestTypeMeta(type: RequestType): RequestTypeOption {
  return REQUEST_TYPES.find((item) => item.id === type) ?? REQUEST_TYPES[2];
}
