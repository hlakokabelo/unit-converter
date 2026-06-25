import UnitSelect from "./UnitSelect";

interface Props {
  value: number;
  result: string;
  units: string[];

  fromUnit: string;
  toUnit: string;

  onValueChange: (value: number) => void;
  onFromUnitChange: (value: string) => void;
  onToUnitChange: (value: string) => void;
}

export default function Converter({
  value,
  result,
  units,
  fromUnit,
  toUnit,
  onValueChange,
  onFromUnitChange,
  onToUnitChange,
}: Props) {
  return (
    <div className="rounded-3xl bg-slate-100 p-6 dark:bg-slate-800">
      <div className="mb-4 grid gap-4 md:grid-cols-2">
        <input
          type="number"
          value={value}
          onChange={(e) => onValueChange(Number(e.target.value))}
          className="h-20 rounded-xl border px-4 text-4xl font-semibold"
        />

        <div className="flex h-20 items-center rounded-xl border bg-white px-4 text-4xl font-semibold dark:bg-slate-900">
          {result}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <UnitSelect
          value={fromUnit}
          options={units}
          onChange={onFromUnitChange}
        />

        <UnitSelect
          value={toUnit}
          options={units}
          onChange={onToUnitChange}
        />
      </div>
    </div>
  );
}