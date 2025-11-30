import React, { useCallback, useState } from "react";
import Heading from "./styles/Heading";
import { IoCloseOutline } from "react-icons/io5";
import OutlinedInput from "@mui/material/OutlinedInput";
import IconButton from "@mui/material/IconButton";
import Options from "./Options";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import "dayjs/locale/pl";
import Box from "@mui/material/Box";
import { createTheme, ThemeProvider, styled } from "@mui/material/styles";
import { useDropzone } from "react-dropzone";
import Drawer from "@mui/material/Drawer";
import background1 from "../assets/images/background-option_1.jpg";
import background2 from "../assets/images/background-option_2.jpg";
import background3 from "../assets/images/background-option_3.jpg";
import background4 from "../assets/images/background-option_4.jpg";
import background5 from "../assets/images/background-option_5.jpg";
import background6 from "../assets/images/background-option_6.jpg";

const CustomOutlinedInput = styled(OutlinedInput)(({ theme }) => ({
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "#DBDADC",
    borderRadius: "2px",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#F26D89",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#F26D89",
    boxShadow: "0 0 0 4px rgba(242, 109, 137, 0.2)",
  },
  "&.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#F26D89",
  },
  "& input::placeholder": {
    color: "#746E78",
    fontWeight: "normal",
    opacity: 1,
  },
  input: {
    fontFamily: "Lato",
    fontSize: "12px",
  },
}));

const StyledDesktopDatePicker = styled(DesktopDatePicker)(({ theme }) => ({
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "#DBDADC",
    borderRadius: "2px",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#F26D89",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#F26D89",
    boxShadow: "0 0 0 4px rgba(242, 109, 137, 0.2)",
  },
  "&.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#F26D89",
  },
  "& input::placeholder": {
    color: "#F26D89",
    fontWeight: "normal",
    opacity: 1,
  },
  input: {
    fontFamily: "Lato",
    fontSize: "12px",
  },
  // "&.MuiButtonBase-root .MuiPickersDay-root .MuiSelected": {
  //   backgroundColor: "#F26D89",
  // },
}));

const newTheme = createTheme({
  // components: {
  //   MuiPickersDay: {
  //     styleOverrides: {
  //       today: {
  //         color: "#1565c0",
  //         borderRadius: "2px",
  //         borderWidth: "1px",
  //         borderColor: "#2196f3",
  //         border: "1px solid",
  //         backgroundColor: "#90caf9",
  //       },
  //     },
  //   },
  // },
});

dayjs.locale("pl");

const Personalize = ({
  isActive,
  setIsActive,
  date,
  setDate,
  siteTitle,
  setSiteTitle,
  backgroundPhoto,
  setBackgroundPhoto,
}) => {
  const pictures = [
    {
      id: 1,
      picked: false,
      photo: background1,
      description: "brama ślubna",
    },
    {
      id: 2,

      picked: false,
      photo: background2,
      description: "róże porozrzucane na stole",
    },
    {
      id: 3,
      picked: false,
      photo: background3,
      description: "kwiaty róż z sercami z drewna leżące na drewanianym stole",
    },
    {
      id: 4,
      picked: false,
      photo: background4,
      description: "kwiaty i pładki róż",
    },
    {
      id: 5,
      picked: false,
      photo: background5,
      description: "róża na białym tle",
    },
    {
      id: 6,
      picked: false,
      photo: background6,
      description: "ślubny bukiet panny młodej",
    },
  ];

  const [opened, setOpened] = useState(true);
  const [titleValue, setTitleValue] = useState(siteTitle);
  const [dateValue, setDateValue] = useState(date);
  const [gallery, setGallery] = useState(pictures);
  const [innerIndex, setInnerIndex] = useState("");
  const [innerPhoto, setInnerPhoto] = useState(backgroundPhoto);

  const [file, setFile] = useState();
  const [fileName, setFileName] = useState("Nie wybrano pliku");
  const [dragged, setDragged] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    setFileName(file.name);
    setDragged(true);
    console.log("działa");
  }, []);

  const { acceptedFiles, getRootProps, getInputProps, isDragActive } =
    useDropzone({ onDrop });

  const popperSx = {
    "& .MuiPaper-root": {
      border: "1px solid yellow",
      backgroundColor: "yellow",
    },
    "&. MuiPaper-root": {
      backgroundColor: "yellow",
    },
  };

  const convertNewDateValue = (newDate) => {
    const newDateValue = dayjs(newDate.$d).format("YYYY-MM-DD");
    setDateValue(newDateValue);
  };

  const pickPhoto = (id, photo) => {
    setInnerIndex(id);
    setInnerPhoto(photo);

    setGallery(
      gallery.map((picture) =>
        picture.id === id ? { ...picture, picked: true } : picture
      )
    );
  };
  const handleBlur = () => {
    setGallery(
      gallery.map((picture) =>
        picture.id === innerIndex ? { ...picture, picked: false } : picture
      )
    );
  };

  const applyForm = () => {
    const handleOnSubmitAfterDrag = async (e) => {
      const formData = new FormData();
      formData.append("file", acceptedFiles[0]);
      formData.append("upload_preset", "wedding_preset");
      formData.append("api_key", import.meta.env.VITE_CLOUDINARY_API_KEY);

      const results = await fetch(
        "https://api.cloudinary.com/v1_1/depyn3xkg/image/upload",
        {
          method: "POST",
          body: formData,
        }
      ).then((r) => r.json());
      setInnerPhoto(results.secure_url);

      console.log(results);
      console.log(innerPhoto);
      setDragged(false);
    };
    if (dragged) {
      handleOnSubmitAfterDrag();
    }

    const handleOnSubmit = async (e) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "wedding_preset");
      formData.append("api_key", import.meta.env.VITE_CLOUDINARY_API_KEY);

      const results = await fetch(
        "https://api.cloudinary.com/v1_1/depyn3xkg/image/upload",
        {
          method: "POST",
          body: formData,
        }
      ).then((r) => r.json());
      setInnerPhoto(results.secure_url);

      console.log(results);
      console.log(innerPhoto);
    };
    if (!dragged) {
      handleOnSubmit();
    }

    setBackgroundPhoto(innerPhoto);
    setSiteTitle(titleValue);
    setDate(dateValue);
    setIsActive(false);
  };

  const handleOnChange = (e) => {
    const target = e.target;
    if (target.files && target.files.length > 0) {
      setFile(target.files[0]);
    }
    const file = e.target.files[0];
    setFileName(file.name);

    //! Preview
    // const file = new FileReader();
    // file.onload = function () {
    //   setPreview(file.result);
    // };
    // file.readAsDataURL(target.files[0]);
    // console.log(file);
  };

  const verify = () => {
    const afterDrag = async (e) => {
      const formData = new FormData();
      formData.append("file", acceptedFiles[0]);
      formData.append("upload_preset", "wedding_preset");
      formData.append("api_key", import.meta.env.VITE_CLOUDINARY_API_KEY);

      const results = await fetch(
        "https://api.cloudinary.com/v1_1/depyn3xkg/image/upload",
        {
          method: "POST",
          body: formData,
        }
      ).then((r) => r.json());
      setInnerPhoto(results.secure_url);
    };
    if (dragged) {
      afterDrag();
    }

    const afterPick = async (e) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "wedding_preset");
      formData.append("api_key", import.meta.env.VITE_CLOUDINARY_API_KEY);

      const results = await fetch(
        "https://api.cloudinary.com/v1_1/depyn3xkg/image/upload",
        {
          method: "POST",
          body: formData,
        }
      ).then((r) => r.json());
      setInnerPhoto(results.secure_url);
    };
    if (!dragged) {
      afterPick();
    }
  };

  const galleryList = gallery.map((picture) => (
    <li
      onClick={() => pickPhoto(picture.id, picture.photo)}
      className={`border-2 rounded-[4px] ${
        picture.picked ? "border-[#F26D89]" : "border-border-gray"
      }`}
      key={picture.id}
    >
      <div
        tabIndex="0"
        onBlur={handleBlur}
        className="h-[100px] w-[168px] max-[600px]:w-auto pr-[3px] max-[600px]:pr-0 "
      >
        <img className="image" src={picture.photo} alt={picture.description} />
      </div>
    </li>
  ));

  return (
    <Drawer anchor="right" open={isActive} onClose={() => setIsActive(false)}>
      <div className="h-screen w-[600px] max-[600px]:w-screen transition duration-300 ease-in-out bg-white text-body-gray border-b border-[#DBDADC] z-50">
        {/* "Header" */}
        <div className="personalize__header flex justify-between items-center mr-8 ml-6 py-6 max-[450px]:mx-[2%] ">
          <Heading>
            <h1 className="text-[20px]">Personalizacja</h1>
          </Heading>
          <IconButton
            onClick={() => {
              setIsActive(false);
            }}
          >
            <IoCloseOutline size={"26px"} color="#746E78" />
          </IconButton>
        </div>

        <div className="personalize__header-devider h-[1px] bg-border-gray mb-8"></div>

        <section className="px-8 max-[450px]:px-[2%]">
          {/* Inputy */}
          <div className="personalize__text-input flex flex-col mb-6 ">
            <div>
              <p className="text-[12px] font-semibold mb-[10px]">Tekst</p>
              <CustomOutlinedInput
                type="text"
                value={titleValue}
                onChange={(e) => setTitleValue(e.target.value)}
                fullWidth
                placeholder="Tekst"
                id="outlined-title"
                name="title"
              />
            </div>
          </div>

          <div className="personalize__date-input flex flex-col justify-between items-center mb-6 ">
            <div className="w-full">
              <p className="text-[12px] font-semibold mb-[10px]">Data ślubu</p>
              <div>
                <LocalizationProvider
                  dateAdapter={AdapterDayjs}
                  adapterLocale="pl"
                >
                  <Box sx={{ maxWidth: "100%", width: "100%" }}>
                    <ThemeProvider theme={newTheme}>
                      <StyledDesktopDatePicker
                        fullWidth
                        value={dayjs(dateValue)}
                        onChange={(newDateValue) =>
                          convertNewDateValue(newDateValue)
                        }
                        sx={{
                          width: "100%",
                        }}
                        PopperProps={{
                          sx: popperSx,
                        }}
                      />
                    </ThemeProvider>
                  </Box>
                </LocalizationProvider>
              </div>
            </div>
          </div>

          {/* Wybór zdjęć */}
          <div className="flex flex-col mb-4 ">
            <div>
              <p className="text-[12px] font-semibold mb-4 ">Zdjęcie w tle</p>
            </div>
            <div>
              <Options opened={opened} setOpened={setOpened} />
            </div>
          </div>

          <ul
            className={`personalize__photos ${
              opened ? "grid" : "hidden"
            } grid-cols-3 grid-rows-2 gap-4 mb-8`}
          >
            {galleryList}
          </ul>

          <div
            className={`${!opened ? "flex" : "hidden"} flex-col justify-center`}
          >
            <label htmlFor="image">
              <div className="flex flex-col justify-around border border-border-gray mb-5">
                <div className="flex flex-col justify-center items-center my-4 max-[600px]:px-[4%] ">
                  <div
                    {...getRootProps()}
                    className="flex justify-center items-center w-[500px] max-[600px]:w-full h-[36px] border-2 border-dashed border-border-gray rounded-[5px] mb-4"
                  >
                    <p className="text-[12px] font-semibold text-body-gray">
                      Przeciągnij tutaj
                    </p>
                  </div>
                  <div className="mx-auto mb-4">
                    <p className="text-[12px] text-[#97939A] ">lub</p>
                  </div>
                  <input
                    {...getInputProps()}
                    className="hidden"
                    id="image"
                    type="file"
                    name="image"
                    accept="image/png, image/jpg"
                    onChange={handleOnChange}
                  />
                  <span className="px-[10px] py-[6px] border-2 border-[#F26D89] rounded-sm text-[12px] uppercase text-[#F26D89] ">
                    wgraj z komputera
                  </span>
                </div>
              </div>
            </label>

            <div className="flex justify-center">
              <span className="mt-[10px] text-[12px] mr-1 font-semibold">
                Plik:
              </span>
              <span className="mt-[10px] text-[12px] mb-2 italic ">
                {fileName}
              </span>
            </div>

            <button
              className="flex justify-center mx-auto mb-4 py-1 px-3 rounded-sm border-2 border-button-pink bg-[#F26D89] hover:bg-white hover:border-button-pink hover:text-[#F26D89] uppercase text-white transition text-[12px] "
              onClick={verify}
            >
              potwierdź
            </button>
          </div>

          <button
            onClick={applyForm}
            className="flex justify-center w-full py-2 px-5 mx-auto bg-button-pink rounded-sm border-2 border-button-pink hover:bg-white hover:border-button-pink hover:text-[#F26D89] uppercase text-white transition "
          >
            zapisz
          </button>
        </section>
      </div>
    </Drawer>
  );
};

export default Personalize;

{
  /* <div className="mt-6 mx-auto mb-4">
  <p className="text-[12px] font-semibold text-body-gray ">
    Przeciągnij tutaj
  </p>
</div>
<div className="mx-auto mb-4">
  <p className="text-[12px] text-[#97939A] ">lub</p>
</div>
<div className="mx-auto mb-6">
  <button className=" px-[10px] py-[3px] border-2 border-[#F26D89] rounded-sm text-[12px] uppercase text-[#F26D89] ">
    wgraj z komputera
  </button>
</div> */
}
