import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import type { Customer } from '../types/customer360';

interface CustomerDetailsTabProps {
  customer: Customer;
}

export const CustomerDetailsTab = ({ customer }: CustomerDetailsTabProps) => (
  <Card elevation={0} sx={{ border: '1px solid #E5E5E5', borderRadius: 3 }}>
    <CardContent>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="subtitle2" color="text.secondary">
            Customer Name
          </Typography>
          <Typography variant="body1">{customer.fullName}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="subtitle2" color="text.secondary">
            Account Number
          </Typography>
          <Typography variant="body1">{customer.accountNumber}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="subtitle2" color="text.secondary">
            Customer ID
          </Typography>
          <Typography variant="body1">{customer.customerId}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="subtitle2" color="text.secondary">
            Branch
          </Typography>
          <Typography variant="body1">{customer.branch}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="subtitle2" color="text.secondary">
            Account Type
          </Typography>
          <Typography variant="body1">{customer.accountType}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="subtitle2" color="text.secondary">
            Relationship Manager
          </Typography>
          <Typography variant="body1">{customer.relationshipManager}</Typography>
        </Grid>
      </Grid>
    </CardContent>
  </Card>
);
