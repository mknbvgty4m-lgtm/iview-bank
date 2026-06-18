import { createTheme } from '@mui/material/styles';

const palette = {
  primary: {
    main: '#F37A20',
    dark: '#D95C00',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#D95C00',
    contrastText: '#ffffff',
  },
  background: {
    default: '#FFFFFF',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#333333',
    secondary: '#666666',
  },
  divider: '#E5E5E5',
};

export const theme = createTheme({
  palette,
  typography: {
    fontFamily: ['Inter', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'].join(','),
    h5: {
      fontWeight: 700,
    },
    body1: {
      color: palette.text.primary,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 10,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});
