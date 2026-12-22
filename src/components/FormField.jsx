import { TextField } from "@mui/material";
export default function FormField({
  name,
  label,
  value,
  error,
  onChange,
  ...props
}) {
  return (
    <TextField
      id={`order-${name}`}
      name={name}
      label={label}
      value={value}
      onChange={onChange}
      error={Boolean(error)}
      helperText={error || " "}
      fullWidth
      {...props}
    />
  );
}
