import { useState } from 'react';

// material-ui
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// project imports
import MainCard from 'components/MainCard';
import IncomeAreaChart from './IncomeAreaChart';

// ==============================|| CUSTOM DATA EXAMPLE ||============================== //

export default function CustomDataExample() {
  const [view, setView] = useState('monthly');

  // Data tùy chỉnh cho ví dụ
  const customData = {
    monthly: {
      labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
      data1: [50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160], // Dữ liệu tùy chỉnh 1
      data2: [40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150]  // Dữ liệu tùy chỉnh 2
    },
    weekly: {
      labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
      data1: [20, 25, 30, 35, 40, 45, 50], // Dữ liệu tùy chỉnh 1
      data2: [15, 20, 25, 30, 35, 40, 45]  // Dữ liệu tùy chỉnh 2
    }
  };

  return (
    <>
      <Grid container alignItems="center" justifyContent="space-between">
        <Grid>
          <Typography variant="h5">Ví dụ sử dụng data tùy chỉnh</Typography>
        </Grid>
        <Grid>
          <Stack direction="row" sx={{ alignItems: 'center' }}>
            <Button
              size="small"
              onClick={() => setView('monthly')}
              color={view === 'monthly' ? 'primary' : 'secondary'}
              variant={view === 'monthly' ? 'outlined' : 'text'}
            >
              Month
            </Button>
            <Button
              size="small"
              onClick={() => setView('weekly')}
              color={view === 'weekly' ? 'primary' : 'secondary'}
              variant={view === 'weekly' ? 'outlined' : 'text'}
            >
              Week
            </Button>
          </Stack>
        </Grid>
      </Grid>
      <MainCard content={false} sx={{ mt: 1.5 }}>
        <Box sx={{ pt: 1, pr: 2 }}>
          <IncomeAreaChart view={view} data={customData} />
        </Box>
      </MainCard>
    </>
  );
}