import React from "react";
import {
  TextField,
  FormControl,
  FormLabel,
  FormHelperText,
} from "@mui/material";

const DateTimePicker = ({
  label = "",
  name = "",
  value = "",
  onChange = () => {},
  disabled = false,
  required = false,
  size = "small",
  placeholder = "",
  showTime = false,
  errorMessage = {},
  min = "",
  max = "",
}) => {
  const finalError = errorMessage?.[name] || "";
  const isError = Boolean(finalError);

  const formatDate = (val) => {
    if (!val) return "";
    const date = new Date(val);
    if (isNaN(date.getTime())) return "";
    return date.toISOString().split("T")[0];
  };

  const formatTime = (val) => {
    if (!val) return "";

    if (typeof val === "string" && /^\d{2}:\d{2}(:\d{2})?$/.test(val)) {
      return val.slice(0, 5);
    }

    const date = new Date(val);
    if (isNaN(date.getTime())) return "";
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  const handleChange = (e) => {
    onChange(name, e.target.value, e);
  };

  const inputType = showTime ? "time" : "date";
  const displayValue = showTime ? formatTime(value) : formatDate(value);

  return (
    <FormControl margin="dense" sx={{ width: "200px" }} error={isError}>
      {label && (
        <FormLabel
          component="legend"
          sx={{ fontSize: 14, color: "#333", marginBottom: "4px" }}
        >
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </FormLabel>
      )}
      <TextField
        type={inputType}
        name={name}
        value={displayValue}
        onChange={handleChange}
        disabled={disabled}
        size={size}
        inputProps={{
          min: min,
          max: max,
        }}
      />
      {isError && (
        <FormHelperText sx={{ color: "red" }}>{finalError}</FormHelperText>
      )}
    </FormControl>
  );
};

export default DateTimePicker;
