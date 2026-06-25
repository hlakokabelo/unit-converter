interface Props {
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

export default function UnitSelect({
  value,
  options,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-12 rounded-xl border border-slate-300 bg-white px-4 dark:border-slate-700 dark:bg-slate-900"
    >
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
}