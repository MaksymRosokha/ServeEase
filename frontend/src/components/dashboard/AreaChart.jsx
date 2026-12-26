import { useId } from 'react'

export default function AreaChart({
  data,
  maxValue,
  height = 200,
  formatTick = (value) => value,
  formatPoint = (value) => value,
}) {
  const gradientId = useId().replace(/:/g, '')
  const width = 640
  const padding = { top: 16, right: 18, bottom: 30, left: 48 }
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom
  const max = maxValue ?? Math.max(...data.map((item) => item.value), 1)
  const baseline = padding.top + chartHeight

  const pointX = (index) => {
    if (data.length === 1) return padding.left + chartWidth / 2
    return padding.left + (index / (data.length - 1)) * chartWidth
  }

  const pointY = (value) =>
    padding.top + chartHeight - Math.min(Math.max(value / max, 0), 1) * chartHeight

  const points = data.map((item, index) => ({
    ...item,
    x: pointX(index),
    y: pointY(item.value),
  }))

  const linePath = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ')

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${baseline} L ${points[0].x} ${baseline} Z`
      : ''

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((fraction) => ({
    value: Math.round(max * fraction),
    y: padding.top + chartHeight - fraction * chartHeight,
  }))

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full"
      role="img"
      aria-label="Monthly trend chart"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6d4aff" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#6d4aff" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {ticks.map((tick) => (
        <g key={tick.value}>
          <line
            x1={padding.left}
            x2={width - padding.right}
            y1={tick.y}
            y2={tick.y}
            stroke="var(--color-slate-200)"
            strokeWidth="1"
            strokeDasharray="2 5"
          />
          <text
            x={padding.left - 10}
            y={tick.y + 4}
            textAnchor="end"
            className="fill-slate-400 text-[10px]"
          >
            {formatTick(tick.value)}
          </text>
        </g>
      ))}

      {areaPath && <path d={areaPath} fill={`url(#${gradientId})`} />}

      {linePath && (
        <path
          d={linePath}
          fill="none"
          stroke="#6d4aff"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {points.map((point) => (
        <g key={point.label}>
          <circle
            cx={point.x}
            cy={point.y}
            r="4"
            fill="var(--color-paper)"
            stroke="#6d4aff"
            strokeWidth="2"
          >
            <title>{`${point.label}: ${formatPoint(point.value)}`}</title>
          </circle>
          <text
            x={point.x}
            y={height - 8}
            textAnchor="middle"
            className="fill-slate-400 text-[10px] font-medium"
          >
            {point.label}
          </text>
        </g>
      ))}
    </svg>
  )
}
