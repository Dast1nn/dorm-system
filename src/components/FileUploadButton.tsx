import UploadRoundedIcon from '@mui/icons-material/UploadRounded';
import { Button } from '@mui/material';
import { useId } from 'react';

interface FileUploadButtonProps {
  label: string;
  accept?: string;
  disabled?: boolean;
  multiple?: boolean;
  onFilesSelected: (files: FileList) => void;
}

export const FileUploadButton = ({
  label,
  accept,
  disabled = false,
  multiple = false,
  onFilesSelected,
}: FileUploadButtonProps) => {
  const inputId = useId();

  return (
    <>
      <input
        accept={accept}
        hidden
        id={inputId}
        multiple={multiple}
        onChange={(event) => {
          if (event.target.files?.length) {
            onFilesSelected(event.target.files);
            event.target.value = '';
          }
        }}
        type="file"
      />
      <Button component="label" disabled={disabled} htmlFor={inputId} startIcon={<UploadRoundedIcon />} variant="outlined">
        {label}
      </Button>
    </>
  );
};
