export type FigureShowMode = 'always' | 'question' | 'solution';

export interface FigurePoint {
  id: string;
  x: number;
  y: number;
  label?: string;
  labelOffset?: [number, number]; // SVG px offset [dx, dy]
  dot?: boolean;
  color?: string;
  radius?: number;
  showIn?: FigureShowMode;
}

export interface FigureSegment {
  from: string;
  to: string;
  dashed?: boolean;
  color?: string;
  width?: number;
  ticks?: 1 | 2 | 3;
  label?: string;
  labelOffset?: [number, number];
  showIn?: FigureShowMode;
}

export interface FigureVector {
  from: string;
  to: string;
  color?: string;
  width?: number;
  dashed?: boolean;
  label?: string;
  labelOffset?: [number, number];
  showIn?: FigureShowMode;
}

export interface FigurePolygon {
  points: string[];
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  dashed?: boolean;
  showIn?: FigureShowMode;
}

export interface FigureRightAngle {
  vertex: string;
  p1: string;
  p2: string;
  size?: number;
  color?: string;
  showIn?: FigureShowMode;
}

export interface FigureAngleArc {
  vertex: string;
  p1: string;
  p2: string;
  radius?: number;
  label?: string;
  labelRadiusOffset?: number;
  color?: string;
  fill?: string;
  showIn?: FigureShowMode;
}

export interface FigureLabel {
  x: number;
  y: number;
  text: string;
  offset?: [number, number];
  color?: string;
  size?: number;
  italic?: boolean;
  bold?: boolean;
  align?: 'start' | 'middle' | 'end';
  showIn?: FigureShowMode;
}

export interface FigureGroundHatch {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  side?: 'below' | 'above'; // where hatch ticks point
  color?: string;
}

export interface FigureBox {
  cx: number;
  cy: number;
  w: number; // math units
  h: number;
  angleDeg?: number;
  fill?: string;
  stroke?: string;
  label?: string;
}

export interface FigureSpec {
  id: string;
  title: string;
  caption?: string;
  width?: number;
  height?: number;
  pad?: number;
  bounds: {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  };
  grid?: {
    showGrid?: boolean;
    showAxes?: boolean;
    step?: number;
    hideOriginLabel?: boolean;
  };
  polygons?: FigurePolygon[];
  groundHatches?: FigureGroundHatch[];
  boxes?: FigureBox[];
  segments?: FigureSegment[];
  vectors?: FigureVector[];
  rightAngles?: FigureRightAngle[];
  angleArcs?: FigureAngleArc[];
  points?: FigurePoint[];
  labels?: FigureLabel[];
}
