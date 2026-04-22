import { Alert, Snackbar } from '@mui/material';
import { useUiStore } from '../store/uiStore';

export const AppSnackbar = () => {
  const snackbar = useUiStore((state) => state.snackbar);
  const hideSnackbar = useUiStore((state) => state.hideSnackbar);

  return (
    <Snackbar
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      autoHideDuration={3500}
      onClose={hideSnackbar}
      open={snackbar.open}
    >
      <Alert onClose={hideSnackbar} severity={snackbar.severity} sx={{ width: '100%' }} variant="filled">
        {snackbar.message}
      </Alert>
    </Snackbar>
  );
};
