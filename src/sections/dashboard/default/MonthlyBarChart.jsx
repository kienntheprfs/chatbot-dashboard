// material-ui
import { useTheme } from '@mui/material/styles';
import { BarChart } from '@mui/x-charts/BarChart';

// Dữ liệu giống như hình với màu sắc tương ứng
// const data = [10, 20, 50, 100, 150]; // Giá trị tương ứng với 1-5 sao
const xLabels = ['1 sao', '2 sao', '3 sao', '4 sao', '5 sao'];

// Màu sắc cho từng cột
const colors = ['#ff4757', '#ff6b47', '#ffd700', '#2ed573', '#3742fa'];

// ==============================|| COLORFUL MONTHLY BAR CHART ||============================== //

export default function MonthlyBarChart({data}) {
  const theme = useTheme();
  const axisFontStyle = { fontSize: 12, fill: '#666666' };

  return (
    <div style={{ width: '100%', height: '400px', padding: '10px', backgroundColor: 'white' }}>
      <BarChart
        hideLegend
        // width={100%}
        height={350}
        series={[{ 
          data: data, 
          label: 'Số lượt đánh giá',
        }]}
        xAxis={[{ 
          data: xLabels, 
          scaleType: 'band', 
          disableLine: true, 
          disableTicks: true, 
          tickLabelStyle: axisFontStyle,
          categoryGapRatio: 0.2,
          barGapRatio: 0.1
        }]}
        yAxis={[{ 
          disableLine: true,
          disableTicks: true,
          tickLabelStyle: { fontSize: 10, fill: '#666666' },
          min: 0,
          max: 160
        }]}
        slotProps={{ 
          bar: { rx: 4, ry: 4 }
        }}
        axisHighlight={{ x: 'none' }}
        margin={{ left: 20, right: 20, top: 20, bottom: 60 }}
        colors={colors}
        sx={{ 
          '& .MuiBarElement-root:hover': { opacity: 0.8 },
          '& .MuiChartsGrid-line': { stroke: '#e0e0e0', strokeDasharray: '3 3' },
          '& .MuiBarElement-root:nth-of-type(1)': { fill: colors[0] },
          '& .MuiBarElement-root:nth-of-type(2)': { fill: colors[1] },
          '& .MuiBarElement-root:nth-of-type(3)': { fill: colors[2] },
          '& .MuiBarElement-root:nth-of-type(4)': { fill: colors[3] },
          '& .MuiBarElement-root:nth-of-type(5)': { fill: colors[4] }
        }}
        grid={{ horizontal: true, vertical: false }}
      />
      
      {/* Legend */}
      {/* <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        marginTop: '10px' 
      }}>
        <div style={{
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          backgroundColor: '#ff4757',
          marginRight: '8px'
        }}></div>
        <span style={{ fontSize: '14px', color: '#666' }}>Số lượt đánh giá</span>
      </div> */}
    </div>
  );
}