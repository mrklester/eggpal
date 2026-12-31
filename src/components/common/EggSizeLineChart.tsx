import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { AXIS_COLOR, GRID_COLOR, TOOLTIP_STYLE } from '../../utils/chartTheme';
import { EGG_SIZES } from '../../utils/eggSize';

type EggSizeLineChartProps = {
  /** One item per point: the x value plus small, medium, large and xlarge. */
  data: object[];
  xKey: string;
  /** Show a dot per point. Useful when there are only a few points. */
  showDots?: boolean;
};

const EggSizeLineChart = ({ data, xKey, showDots = false }: EggSizeLineChartProps) => (
  <ResponsiveContainer width="100%" height="100%">
    <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
      <CartesianGrid vertical={false} stroke={GRID_COLOR} />
      <XAxis dataKey={xKey} stroke={AXIS_COLOR} fontSize={12} axisLine={false} tickLine={false} />
      <YAxis stroke={AXIS_COLOR} fontSize={12} width={36} axisLine={false} tickLine={false} />
      <Tooltip contentStyle={TOOLTIP_STYLE} />
      <Legend
        iconType="circle"
        iconSize={8}
        formatter={(name) => <span style={{ color: AXIS_COLOR, fontSize: 14 }}>{name}</span>}
      />
      {EGG_SIZES.map(({ key, label, color }) => (
        <Line key={key} type="monotone" dataKey={key} name={label} stroke={color} strokeWidth={2} dot={showDots} connectNulls />
      ))}
    </LineChart>
  </ResponsiveContainer>
);

export default EggSizeLineChart;
