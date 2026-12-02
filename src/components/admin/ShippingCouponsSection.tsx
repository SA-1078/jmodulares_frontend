import { Grid2 as Grid } from '@mui/material';
import { AdminShippingZonesCard } from './AdminShippingZonesCard';
import { AdminCouponsCard } from './AdminCouponsCard';

export function ShippingCouponsSection() {
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, lg: 6 }}>
        <AdminShippingZonesCard />
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}>
        <AdminCouponsCard />
      </Grid>
    </Grid>
  );
}
