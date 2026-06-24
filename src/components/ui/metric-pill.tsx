interface MetricPillProps {
  label: string;
  value: string | number;
  icon?: string;
  colorClass?: string;
}

export function MetricPill({ label, value, icon, colorClass = '' }: MetricPillProps) {
  const colorStyles = colorClass ? ' ' + colorClass : '';
  return (
    <span
      className={
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/[0.04] border border-white/[0.06]' +
        colorStyles
      }
    >
      {icon ? <span className="text-xs leading-none">{icon}</span> : null}
      <span className="text-slate-400">{label}</span>
      <span className="text-white font-semibold tabular-nums">{value}</span>
    </span>
  );
}
