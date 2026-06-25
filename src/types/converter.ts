export interface Unit {
  label: string;
  factor: number;
}

export interface Category {
  name: string;
  units: Unit[];
}