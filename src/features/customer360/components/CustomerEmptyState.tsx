import { Box, Card, CardContent, Typography } from '@mui/material';
import * as SearchOffIconModule from '@mui/icons-material/SearchOff.js';

const resolveIcon = (module: any) => module?.default?.default || module?.default || module;
const SearchOffIcon = resolveIcon(SearchOffIconModule) as any;

export const CustomerEmptyState = () => (
  <Card elevation={0} sx={{ border: '1px dashed #D95C00', borderRadius: 4, py: 8, px: 4, textAlign: 'center' }}>
    <CardContent>
      <Box mb={2} display="inline-flex" alignItems="center" justifyContent="center" sx={{ width: 72, height: 72, borderRadius: '50%', backgroundColor: '#FFF2E7', color: '#D95C00' }}>
        <SearchOffIcon sx={{ fontSize: 36 }} />
      </Box>
      <Typography variant="h6" color="text.primary" mb={1} fontWeight={700}>
        Search for a customer to get started
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Search for a customer using Account No to view customer details, service requests and recommended offers
      </Typography>
    </CardContent>
  </Card>
);
