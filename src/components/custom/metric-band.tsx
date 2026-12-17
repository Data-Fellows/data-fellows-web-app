type Metric = { value: number; suffix: string; label: string };
export default function MetricBand({
  metrics,
  className = "",
}: {
  metrics: readonly Metric[];
  className?: string;
}) {
  return (
    <dl
      className={`grid grid-cols-2 lg:grid-cols-4 bg-navy-deep text-navy-deep-foreground ${className}`}
    >
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="flex flex-col-reverse justify-end p-5 sm:p-8 border-r border-white/20"
        >
          <dt className="mt-3 text-sm leading-relaxed">{metric.label}</dt>
          <dd className="font-display text-brand-blue font-bold tracking-tight text-3xl sm:text-5xl">
            {metric.value.toLocaleString("en-US")}
            {metric.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
