import { yupResolver } from '@hookform/resolvers/yup';
import * as AddIconModule from '@mui/icons-material/Add.js';
import * as SearchIconModule from '@mui/icons-material/Search.js';
import {
  Box,
  Button,
  InputAdornment,
  Stack,
  TextField,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { object, string } from 'yup';

const resolveIcon = (module: any) => module?.default?.default || module?.default || module;
const AddIcon = resolveIcon(AddIconModule) as any;
const SearchIcon = resolveIcon(SearchIconModule) as any;

interface CustomerSearchFormProps {
  onSearch: (accountNumber: string) => void;
  loading: boolean;
}

interface CustomerSearchFormFields {
  accountNumber: string;
}

const searchSchema = object({
  accountNumber: string()
    .required('Account Number is required')
    .matches(/^[0-9]+$/, 'Account Number must contain digits only')
    .min(10, 'Account Number must be at least 10 digits')
    .max(12, 'Account Number must not exceed 12 digits')
    .trim(),
});

export const CustomerSearchForm = ({ onSearch, loading }: CustomerSearchFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomerSearchFormFields>({
    resolver: yupResolver(searchSchema),
    mode: 'onTouched',
  });

  const handleFormSubmit = (data: CustomerSearchFormFields) => {
    onSearch(data.accountNumber.replace(/\s+/g, ''));
  };

  return (
    <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="flex-end">
        <TextField
          fullWidth
          label="Account Number"
          variant="outlined"
          id="accountNumber"
          inputProps={{ maxLength: 12, inputMode: 'numeric', pattern: '[0-9]*' }}
          error={Boolean(errors.accountNumber)}
          helperText={errors.accountNumber?.message}
          {...register('accountNumber')}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            'aria-label': 'account number',
          }}
        />

        <Button
          variant="contained"
          color="primary"
          type="submit"
          disabled={loading}
          sx={{ minWidth: 144 }}
        >
          Search
        </Button>

        <Button variant="outlined" color="primary" startIcon={<AddIcon />} sx={{ minWidth: 200 }}>
          Advanced Search
        </Button>
      </Stack>
    </Box>
  );
};
