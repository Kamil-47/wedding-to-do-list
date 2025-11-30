import React from "react";
import { IoCloseOutline } from "react-icons/io5";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import { FiShare2 } from "react-icons/fi";
import Heading from "./styles/Heading";

const IOSSwitch = styled((props) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 44,
  height: 25,
  padding: 0,
  "& .MuiSwitch-switchBase": {
    padding: 0,
    margin: "2px 0px 1px 2px",
    transitionDuration: "300ms",
    "&.Mui-checked": {
      transform: "translateX(20px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: "#F26D89",
        opacity: 1,
        border: 0,
        ...theme.applyStyles("dark", {
          backgroundColor: "#2ECA45",
        }),
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        opacity: 0.5,
      },
    },
    "&.Mui-focusVisible .MuiSwitch-thumb": {
      color: "#33cf4d",
      border: "6px solid #fff",
    },
    "&.Mui-disabled .MuiSwitch-thumb": {
      color: theme.palette.grey[100],
      ...theme.applyStyles("dark", {
        color: theme.palette.grey[600],
      }),
    },
    "&.Mui-disabled + .MuiSwitch-track": {
      opacity: 0.7,
      ...theme.applyStyles("dark", {
        opacity: 0.3,
      }),
    },
  },
  "& .MuiSwitch-thumb": {
    boxSizing: "border-box",
    width: 20,
    height: 20,
  },
  "& .MuiSwitch-track": {
    borderRadius: 26 / 2,
    backgroundColor: "#E9E9EA",
    opacity: 1,
    transition: theme.transitions.create(["background-color"], {
      duration: 500,
    }),
    ...theme.applyStyles("dark", {
      backgroundColor: "#39393D",
    }),
  },
}));

const Share = ({ dialogRef }) => {
  return (
    <div className="w-[530px] max-[570px]:w-full pl-10 pb-10 max-[430px]:pb-8 max-[430px]:pl-8 ">
      <div className="flex flex-row justify-between max-[500px]: h-[56px] mt-[6px] bg-white mb-10 max-[430px]:mb-4 max-[430px]:mt-4">
        <div className="flex flex-row items-end max-[430px]:items-center justify-beetween">
          <button className="cursor-auto mb-1">
            <FiShare2
              color="#746E78"
              className="inline mr-2 align-top"
              size={"24px"}
            />
          </button>
          <Heading>
            <h4 className="text-[20px] max-[500px]:text-[18px] font-medium ">
              Wyślij link do listy swoim bliskim!
            </h4>
          </Heading>
        </div>
        <div className="flex items-start justify-end mt-[-3px] mr-[3px] max-[430px]:mt-[-14px]">
          <IconButton
            className=""
            onClick={() => dialogRef.current.close()}
            size="small"
          >
            <IoCloseOutline size={"26px"} color="#302836" />
          </IconButton>
        </div>
      </div>

      <div className="flex flex-row items-center justify-between pr-10 max-[500px]:pr-[1%]">
        <div className="text-[14px]">
          <div className=" font-semibold mb-[10px] ">Udostępnij listę</div>
          <div className="text-body-gray-light">Zmień na publiczną.</div>
        </div>
        <FormGroup>
          <FormControlLabel control={<IOSSwitch sx={{ m: 1 }} />} />
        </FormGroup>
      </div>
    </div>
  );
};

export default Share;
