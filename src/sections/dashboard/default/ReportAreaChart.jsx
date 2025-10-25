// material-ui
import { useTheme } from '@mui/material/styles';

import { PieChart } from '@mui/x-charts/PieChart';
import { chatbotData } from '../../../data/chatbotData';

// ==============================|| POPULAR TOPICS DONUT CHART ||============================== //

export default function ReportAreaChart() {
  const theme = useTheme();

  const topics = chatbotData.popularTopics || {};
  const sortedEntries = Object.entries(topics).sort((a, b) => b[1] - a[1]);
  const MAX_SLICES = 6;
  const topEntries = sortedEntries.slice(0, MAX_SLICES);
  const otherSum = sortedEntries.slice(MAX_SLICES).reduce((sum, [, v]) => sum + v, 0);
  const finalEntries = otherSum > 0 ? [...topEntries, ['Khác', otherSum]] : topEntries;
  const pieData = finalEntries.map(([label, value], idx) => ({ id: idx, value, label }));

  return (
    <PieChart
      series={[
        {
          data: pieData,
          innerRadius: 40,
          paddingAngle: 2,
          cornerRadius: 2,
          valueFormatter: (item) => `${item.value}`
        }
      ]}
      slotProps={{ legend: { hidden: true } }}
      colors={[
        theme.palette.info.main,
        theme.palette.success.main,
        theme.palette.warning.main,
        theme.palette.error.main,
        theme.palette.primary.main,
        theme.palette.secondary.main,
        theme.palette.grey[500]
      ]}
      height={340}
    />
  );
}
