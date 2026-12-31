export interface Floor {
  id: string;
  siteId: string;
  name: string;
  description: string | null;
  displayOrder: number;
  isActive: boolean;
  rowVersion: string;
}

export interface FloorWrite {
  name: string;
  description: string | null;
  displayOrder: number;
  rowVersion?: string;
}

export interface Vertex {
  x: number;
  y: number;
}

export interface ZoneLayout {
  floorId: string;
  zoneId: string;
  cameraId: string;
  zoneName: string;
  cameraName: string;
  vertices: Vertex[];
  rowVersion: string;
}
