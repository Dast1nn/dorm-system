import { LoadingButton } from '@mui/lab';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmText?: string;
  loading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const ConfirmDialog = ({
  open,
  title,
  description,
  confirmText = 'Confirm',
  loading = false,
  onClose,
  onConfirm,
}: ConfirmDialogProps) => (
  <Dialog maxWidth="xs" onClose={onClose} open={open} fullWidth>
    <DialogTitle>{title}</DialogTitle>
    <DialogContent>
      <DialogContentText>{description}</DialogContentText>
    </DialogContent>
    <DialogActions sx={{ px: 3, pb: 3 }}>
      <Button onClick={onClose} variant="outlined">
        Cancel
      </Button>
      <LoadingButton loading={loading} onClick={onConfirm} variant="contained">
        {confirmText}
      </LoadingButton>
    </DialogActions>
  </Dialog>
);
