import { memo } from 'react';
import { TextField } from '@mui/material';

const CustomTextField = memo(({ label, name, value, onChange, onBlur, error, helperText, type = 'text', fullWidth = true, size = 'medium', placeholder, sx = {}, ...props }) => {
  return (
    <TextField
      label={label}
      name={name}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      error={error}
      helperText={helperText}
      type={type}
      fullWidth={fullWidth}
      size={size}
      placeholder={placeholder}
      variant="outlined"
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: '8px',
        },
        ...sx,
      }}
      {...props}
    />
  );
});

CustomTextField.displayName = 'CustomTextField';

export default CustomTextField;
