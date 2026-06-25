import { Category } from "../types/converter";

export const categories: Category[] = [
  {
    name: "Length",
    units: [
      { label: "Millimeter", factor: 0.001 },
      { label: "Centimeter", factor: 0.01 },
      { label: "Meter", factor: 1 },
      { label: "Kilometer", factor: 1000 },
      { label: "Mile", factor: 1609.344 }
    ]
  },

  {
    name: "Weight",
    units: [
      { label: "Gram", factor: 1 },
      { label: "Kilogram", factor: 1000 },
      { label: "Pound", factor: 453.592 }
    ]
  },

  {
    name: "Temperature",
    units: [
      { label: "Celsius", factor: 1 },
      { label: "Fahrenheit", factor: 1 },
      { label: "Kelvin", factor: 1 }
    ]
  }
];