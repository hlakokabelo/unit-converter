import { useMemo, useState } from "react";
import Converter from "./components/Converter";
import { categories } from "./data/conversions";

export default function App() {
  const [categoryName, setCategoryName] =
    useState("Length");

  const category = categories.find(
    (c) => c.name === categoryName
  )!;

  const [value, setValue] = useState(1);

  const [fromUnit, setFromUnit] =
    useState(category.units[0].label);

  const [toUnit, setToUnit] =
    useState(category.units[2].label);

  const result = useMemo(() => {
    const from = category.units.find(
      (u) => u.label === fromUnit
    );

    const to = category.units.find(
      (u) => u.label === toUnit
    );

    if (!from || !to) return "0";

    return ((value * from.factor) / to.factor).toFixed(6);
  }, [value, fromUnit, toUnit, category]);

  return (
    <main className="min-h-screen bg-white p-6 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-4xl font-bold text-slate-900 dark:text-white">
          Unit Converter
        </h1>

        <select
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          className="mb-4 h-12 rounded-xl border px-4"
        >
          {categories.map((category) => (
            <option key={category.name}>
              {category.name}
            </option>
          ))}
        </select>

        <Converter
          value={value}
          result={result}
          units={category.units.map((u) => u.label)}
          fromUnit={fromUnit}
          toUnit={toUnit}
          onValueChange={setValue}
          onFromUnitChange={setFromUnit}
          onToUnitChange={setToUnit}
        />
      </div>
    </main>
  );
}