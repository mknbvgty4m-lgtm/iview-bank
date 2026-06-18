import { Suspense, useEffect, type SyntheticEvent } from 'react';
import * as AccountCircleIconModule from '@mui/icons-material/AccountCircle.js';
import * as NotificationsNoneIconModule from '@mui/icons-material/NotificationsNone.js';
import * as SecurityIconModule from '@mui/icons-material/Security.js';
import { Box, Button, Card, CardContent, Container, Grid, Stack, Tab, Tabs, Typography, useMediaQuery, useTheme } from '@mui/material';
import { CustomerDetailsTab } from '../components/CustomerDetailsTab';
import { CustomerEmptyState } from '../components/CustomerEmptyState';
import { CustomerSearchForm } from '../components/CustomerSearchForm';
import { useCustomer360 } from '../hooks/useCustomer360';

const resolveIcon = (module: any) => module?.default?.default || module?.default || module;

const tabLabels = [
  'Customer Details',
  'General Info & Quick Links',
  'Service Requests',
  'Locker Details',
  'Travel Card',
];

const Customer360Page = () => {
  const { state, actions } = useCustomer360();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    sessionStorage.setItem('sessionExpiry', String(Date.now() + Number(import.meta.env.VITE_SESSION_TIMEOUT || '900000')));
  }, []);

  const handleTabChange = (_event: SyntheticEvent, newValue: number) => {
    actions.setTab(newValue);
  }; 

  const AccountCircleIcon = resolveIcon(AccountCircleIconModule) as any;
  const NotificationsNoneIcon = resolveIcon(NotificationsNoneIconModule) as any;
  const SecurityIcon = resolveIcon(SecurityIconModule) as any;

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#F5F5F5' }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #F37A20 0%, #D95C00 100%)',
          color: '#fff',
          py: { xs: 3, md: 4 },
          px: { xs: 2, md: 4 },
        }}
      >
        <Container maxWidth="xl">
          <Stack direction={{ xs: 'column', md: 'row' }} alignItems="center" justifyContent="space-between" spacing={2}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ width: 48, height: 48, borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.24)' }} />
              <Box>
                <Typography variant="h5" fontWeight={700}>
                  View 360
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.92 }}>
                  ICICI Customer 360 Search
                </Typography>
              </Box>
            </Stack>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 3, p: 1.5 }}>
              <AccountCircleIcon fontSize="large" />
              <Box>
                <Typography variant="subtitle2">Rohit Gupta</Typography>
                <Typography variant="caption" sx={{ display: 'block', opacity: 0.85 }}>
                  Last login: 18 Jun 2026, 09:51 IST
                </Typography>
              </Box>
              <NotificationsNoneIcon />
              <Stack direction="row" spacing={1} alignItems="center" sx={{ bgcolor: 'rgba(255,255,255,0.24)', borderRadius: 2, px: 1.5, py: 0.75 }}>
                <SecurityIcon fontSize="small" />
                <Typography variant="caption">Secure Session</Typography>
              </Stack>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: { xs: 3, md: 4 } }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card sx={{ borderRadius: 4, border: '1px solid #E5E5E5', overflow: 'hidden' }}>
              <CardContent>
                <Stack direction={{ xs: 'column', md: 'row' }} alignItems={{ xs: 'flex-start', md: 'center' }} justifyContent="space-between" spacing={2} mb={3}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography variant="h6" fontWeight={700}>
                      Customer Search
                    </Typography>
                    <Button variant="outlined" color="secondary" size="small" sx={{ borderRadius: 2, py: 1 }}>
                      Add
                    </Button>
                  </Stack>
                  <Typography variant="subtitle2" color="text.secondary">
                    Search for customer details, requests and offerings.
                  </Typography>
                </Stack>
                <CustomerSearchForm onSearch={actions.searchCustomer} loading={state.loading} />
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card sx={{ borderRadius: 4, border: '1px solid #E5E5E5' }}>
              <Tabs
                value={state.activeTab}
                onChange={handleTabChange}
                variant={isMobile ? 'scrollable' : 'standard'}
                scrollButtons="auto"
                allowScrollButtonsMobile
                sx={{ px: 2, backgroundColor: '#fafafa' }}
              >
                {tabLabels.map((label) => (
                  <Tab key={label} label={label} sx={{ textTransform: 'none', minWidth: 160 }} />
                ))}
              </Tabs>
              <CardContent>
                <Suspense fallback={<Typography>Loading content...</Typography>}>
                  {state.selectedCustomer ? (
                    <CustomerDetailsTab customer={state.selectedCustomer} />
                  ) : (
                    <CustomerEmptyState />
                  )}
                </Suspense>
                {state.error && (
                  <Box mt={3} sx={{ color: '#D32F2F' }}>
                    <Typography variant="body2">{state.error}</Typography>
                  </Box>
                )}
                {state.loading && (
                  <Box mt={3} sx={{ color: '#F37A20' }}>
                    <Typography variant="body2">Searching account details, please wait...</Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Customer360Page;
