export type SurfaceStatus = "healthy" | "caries" | "filled" | "fracture" | "sealant" | "cleaning";

export type GlobalToothStatus = 
  "present" | "absent" | "endodontics" | 
  "crown" | "implant" | "extraction" | "cleaning" |
  "erupting" | "mobility1" | "mobility2" | "mobility3";

export interface ToothHistoryEntry {
  date: string;
  description: string;
}

export type SurfaceKey = "occlusal" | "mesial" | "distal" | "vestibular" | "lingual";

export interface ToothState {
  id: number;
  surfaces: Record<SurfaceKey, SurfaceStatus>;
  globalStatus: GlobalToothStatus;
  notes: string;
  history: ToothHistoryEntry[];
}

export const INITIAL_SURFACES: Record<SurfaceKey, SurfaceStatus> = {
  occlusal: "healthy",
  mesial: "healthy",
  distal: "healthy",
  vestibular: "healthy",
  lingual: "healthy",
};

export const SURFACE_COLORS: Record<SurfaceStatus, string> = {
  healthy: "#FFFFFF",
  caries: "#E74C3C",
  filled: "#3498DB",
  fracture: "#E67E22",
  sealant: "#2ECC71",
  cleaning: "#06B6D4",
};

export type PaintModeStatus = SurfaceStatus | GlobalToothStatus | null;
