import React from "react";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { styled } from "@mui/material/styles";
import dayjs from "dayjs";
import { PickersLayout } from "@mui/x-date-pickers";
import { WiDayThunderstorm } from "react-icons/wi";

dayjs.locale("pl");

const StyledPickersLayout = styled(PickersLayout)({
  ".MuiDateCalendar-root": {
    color: "#bbdefb",
    borderRadius: "6px",
    borderWidth: "10px",
    borderColor: "#F26D89",
    border: "10px solid",
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "white",
    borderRadius: "2px",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "white",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#FCFCFC",
  },
  "&.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#FCFCFC",
  },
  "& input::placeholder": {
    color: "#746E78",
    fontWeight: "normal",
    opacity: 1,
  },
  input: {
    padding: "2px",
    fontFamily: "Lato",
    fontSize: "16px",
  },
});

export default function StyledPickerContainer() {
  return (
    <DesktopDatePicker
      slots={{
        layout: StyledPickersLayout,
      }}
    />
  );
}
