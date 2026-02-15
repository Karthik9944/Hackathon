
export type Language = 'en' | 'ta' | 'hi';

export interface WaterPoint {
  id: string;
  lat: number;
  lng: number;
  timestamp: string;
  type: 'Borewell' | 'Canal' | 'Tap' | 'IoT Node';
  contaminants: {
    pH: number;
    nitrates: number;
    chromium: number;
    lead: number;
    tds: number;
    turbidity: number;
  };
  intensity: number; // 0-100 scale
  visualEvidence?: string;
  status: 'Critical' | 'Warning' | 'Safe';
}

export interface HealthCase {
  id: string;
  pincode: string;
  waterSource: string;
  diagnosis: string;
  symptoms: string[];
  lat: number;
  lng: number;
}

export interface LegalPetition {
  id: string;
  title: string;
  date: string;
  status: 'Draft' | 'Submitted' | 'Processing' | 'Action Taken';
  targetAuthority: string;
  evidenceCount: number;
  content: string;
}

export interface IoTNode {
  id: string;
  locationName: string;
  status: 'Online' | 'Offline' | 'Alert';
  lastReading: {
    tds: number;
    ph: number;
    temp: number;
    dissolvedOxygen: number;
  };
}

export interface ImpactMetric {
  label: string;
  value: string;
  change: string;
  description: string;
}
