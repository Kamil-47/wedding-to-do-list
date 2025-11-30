import React from "react";
import Heading from "../components/styles/Heading";
import HeadingWhite from "../components/styles/HeadingWhite";
import { GoArrowDown } from "react-icons/go";
import { RxExit } from "react-icons/rx";
import { TbEdit } from "react-icons/tb";
import { FiShare2 } from "react-icons/fi";
import { FiPlus } from "react-icons/fi";
import Checkbox from "@mui/material/Checkbox";
import { LuMenu } from "react-icons/lu";
import { FiMoreVertical } from "react-icons/fi";
import { styled, createTheme } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { FaRegHeart } from "react-icons/fa6";
import { blueGrey } from "@mui/material/colors";
import Personalize from "./Personalize";

const HomePage = () => {
  // const grey = blueGrey[800];

  const theme = createTheme({
    palette: {
      primary: {
        main: blueGrey[800],
      },
    },
  });

  const MyToolTip = styled(({ className, ...props }) => (
    <Tooltip {...props} arrow classes={{ popper: className }} />
  ))(({ theme }) => ({
    [`& .${tooltipClasses.arrow}`]: {
      color: theme.palette.primary.main,
    },
    [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: theme.palette.primary.main,
    },
  }));

  return (
    <>
      <header></header>

      {/* Licznik */}
      <section className="text-white h-screen bg-[url('../public/images/background1.png')] bg-cover bg-center bg-black bg-opacity-50 mb-28">
        {/* <section className="flex justify-end">
          <Personalize />
        </section> */}
        <div className="flex flex-col justify-evenly w-full h-full bg-black/45">
          <div className="mx-auto max-w-screen-xl w-5/6 flex items-center justify-end mb-14 mt-3">
            {/* Main Icons */}
            <div className="max-[650px]:hidden">
              <button className="mr-3 py-2 px-5 border border-white/60 solid rounded-sm uppercase">
                <RxExit size={"22px"} className="inline mr-2 align-top" />
                wyloguj
              </button>
              <button className="py-2 px-5 bg-button-pink rounded-sm uppercase">
                <TbEdit className="inline mr-2 text-2xl align-top" />
                personalizuj
              </button>
            </div>

            {/* -- Small ones */}
            <div className="max-[650px]:block hidden">
              <button className="mr-3 p-2 border w-[40px] h-[40px] border-white/60 solid rounded-sm uppercase">
                <RxExit size={"22px"} className="inline align-top" />
              </button>
              <button className="p-2 bg-button-pink rounded-sm uppercase">
                <TbEdit size={"24px"} className="inline align-top" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center h-2/5 max-[850px]:mx-[2%]">
            <HeadingWhite>
              <p className="text-heading-2 text-center max-[650px]:text-heading-phone">
                Joanna i Jakub pobierają się za:
              </p>
            </HeadingWhite>
            <p className="text-[160px] tracking-wider uppercase font-bold max-[650px]:text-[80px] ">
              34 dni
            </p>
          </div>

          <div className="flex flex-col items-center ">
            <HeadingWhite>
              <p className="text-[15px] mb-3">Gotowość do ślubu:</p>
            </HeadingWhite>
            <p className="text-[30px] mb-6">65%</p>

            <div className="mb-6 bg-gradient-to-r from-progress-light to-progess-dark w-[400px] max-[450px]:w-[96%] h-2.5 rounded-full"></div>
            <p className="text-xs mb-10">pozostało 13 zadań</p>
            <button className="bg-white/30 rounded-full py-1.5 px-1.5">
              <GoArrowDown size={"30px"} />
            </button>
          </div>
        </div>
      </section>

      {/* Todo */}
      <section className="h-screen mx-auto">
        <div className="max-w-[800px] max-[700px]:max-w-auto mx-auto mb-8 max-[700px]:mb-3 max-[850px]:mx-[2%] ">
          <div className="flex items-center justify-between mb-4">
            {/* Tytuł */}
            <Heading>
              <p className="text-heading-1 font- max-[700px]:text-heading-phone">
                Lista ślubna
              </p>
            </Heading>

            {/* Buttons */}
            <div className="max-[700px]:hidden block">
              <button className="mr-2.5 py-3 px-5 border-2 solid border-border-gray rounded-full uppercase text-body-gray">
                <FiShare2
                  size={"24px"}
                  color="#7F7A82"
                  className="inline mr-2 align-top"
                />
                udostępnij
              </button>
              <button className="py-3 px-5 bg-button-pink rounded-full uppercase text-white shadow-2">
                <FiPlus
                  size={"24px"}
                  color="white"
                  className="inline mr-2 align-top "
                />
                dodaj zadanie
              </button>
            </div>

            {/* -- Small ones */}
            <div className="max-[700px]:block hidden ">
              <button className="p-[10px] mr-2 border-2 solid border-border-gray rounded-full uppercase text-body-gray">
                <FiShare2
                  size={"24px"}
                  color="#4F4854"
                  className="inline ml-[-1px] align-top"
                />
              </button>
              <button className="p-[10px] bg-button-pink rounded-full uppercase text-white shadow-2">
                <FiPlus
                  size={"24px"}
                  color="white"
                  className="inline ml-[-1px] align-top "
                />
              </button>
            </div>
          </div>
          <p className="max-[700px]:hidden text-body-gray-light">
            Lista ślubna pomoże Ci zorganizować wszystko, czego potrzebujesz na
            swoje wesele! <br />
            Edytuj pola klikając na nie, zmieniaj ich kolejność przesuwając w
            górę i w dół.
          </p>
        </div>

        {/* Wybierz listę */}
        <div className="flex items-center flex-row h-10 max-w-[800px] max-[850px]:max-w-auto mx-auto max-[850px]:mx-[2%] mb-8 px-1.5 bg-bgc-gray rounded-md text-xs uppercase">
          <div className="flex justify-center items-center bg-white rounded w-1/2 h-7 shadow-1 text-body-gray cursor-pointer">
            <p>do wykonania (146)</p>
          </div>
          <div className="flex justify-center items-center w-1/2 rounded h-7 text-body-gray-light cursor-pointer">
            <p>ukończone (12)</p>
          </div>
        </div>

        {/* Lista */}
        <ul className="flex flex-col items-center text-body-gray mx-auto mb-[6px]">
          {/* breakpoint: 1100px */}
          <li className="flex cursor-pointer max-w-[800px] max-[850px]:max-w-auto">
            <div className="flex justify-between items-center justify-self-center w-[800px] max-[850px]:w-screen h-[72px] border-y border-border-gray">
              <div className="flex justify-center">
                <Checkbox
                  sx={{
                    color: "#DBDADC",
                    "&.Mui-checked": {
                      color: "#F26D89",
                    },
                  }}
                />
                <p className="flex items-center ml-5">1</p>
              </div>

              {/* Akcje listy */}
              <div className="max-[850px]:hidden">
                <MyToolTip title="Przesuń w górę / dół" placement="top" arrow>
                  <IconButton
                    sx={{
                      "&.MuiIconButton-root": {
                        color: "#746E78",
                      },
                    }}
                  >
                    <LuMenu size={"24px"} />
                  </IconButton>
                </MyToolTip>
                <Tooltip
                  title="Dodaj nowe zadanie poniżej"
                  placement="top"
                  arrow
                >
                  <IconButton
                    sx={{
                      "&.MuiIconButton-root": {
                        color: "#746E78",
                      },
                    }}
                  >
                    <FiPlus size={"24px"} />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Menu" placement="top" arrow>
                  <IconButton
                    sx={{
                      "&.MuiIconButton-root": {
                        color: "#746E78",
                      },
                    }}
                  >
                    <FiMoreVertical size={"24px"} />
                  </IconButton>
                </Tooltip>
              </div>
              <div className="max-[850px]:block hidden">
                <Tooltip title="Menu" placement="top" arrow>
                  <IconButton
                    sx={{
                      "&.MuiIconButton-root": {
                        color: "#302836",
                      },
                    }}
                  >
                    <FiMoreVertical size={"24px"} />
                  </IconButton>
                </Tooltip>
              </div>
            </div>
          </li>
        </ul>

        <div className="max-[850px]:mx-[2%] ">
          <button className="flex justify-center items-center h-6 w-[800px] max-[850px]:w-full bg-[#FEF4F6] border-2 border-dashed border-button-pink rounded-[5px] mb-5 mx-auto">
            <FiPlus size={"20px"} color="#F26D89" />
          </button>
          <button className="flex justify-center w-[155px] max-[400px]:w-full py-2 px-5 bg-button-pink rounded-sm mx-auto">
            <p className="uppercase text-white">pokaż więcej</p>
          </button>
        </div>
      </section>

      {/* Wishes */}
      <section className="mx-auto mb-16">
        <div className="flex justify-center mb-[60px] max-[760px]:mb-5 max-[760px]:justify-start max-[760px]:ml-[2%] ">
          <Heading>
            <h1 className="text-heading-1 text-heading-black max-[760px]:text-heading-phone ">
              Lista życzeń
            </h1>
          </Heading>
        </div>

        <div className="grid grid-cols-3 max-w-7xl mx-auto max-[760px]:grid-cols-none max-[760px]:grid-rows-3 ">
          <div className="mx-2 mb-5">
            <div className="h-[300px] bg-slate-300"></div>
            {/* <img
              className="h-[300px] object-cover"
              src="../public/images/wedding-invatation.png"
              alt="zaproszenie ślubne"
            /> */}
            <div className="flex justify-between p-[10px] ">
              <div>
                <p className="text-[14px] mb-[6px]">Boho eco wzór</p>
                <div className="flex items-center">
                  <p className="text-[12px] text-body-gray-light mr-[6px] ">
                    Cena:
                  </p>
                  <p className="mr-[6px] text-[12px] text-body-gray-light line-through">
                    3,09 zł
                  </p>
                  <p className="text-[14px] text-[#F26D89] font-semibold align-bottom ">
                    {" "}
                    2,99 zł
                  </p>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex justify-end mb-2 ">
                  <FaRegHeart size={"20px"} color={"#DBDADC"} />
                </div>
                <div className="flex items-center">
                  <p className="text-[12px] text-body-gray-light">2 wzory</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-2 mb-5">
            <div className="h-[300px] bg-slate-300"></div>
            <div className="flex justify-between p-[10px] ">
              <div>
                <p className="text-[14px] mb-[6px]">Boho eco wzór</p>
                <div className="flex items-center">
                  <p className="text-[12px] text-body-gray-light mr-[6px] ">
                    Cena:
                  </p>
                  <p className="mr-[6px] text-[12px] text-body-gray-light line-through">
                    3,09 zł
                  </p>
                  <p className="text-[14px] text-[#F26D89] font-semibold align-bottom ">
                    {" "}
                    2,99 zł
                  </p>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex justify-end mb-2 ">
                  <FaRegHeart size={"20px"} color={"#DBDADC"} />
                </div>
                <div className="flex items-center">
                  <p className="text-[12px] text-body-gray-light">2 wzory</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-2">
            <div className="h-[300px] bg-slate-300"></div>
            <div className="flex justify-between p-[10px] ">
              <div>
                <p className="text-[14px] mb-[6px]">Boho eco wzór</p>
                <div className="flex items-center">
                  <p className="text-[12px] text-body-gray-light mr-[6px] ">
                    Cena:
                  </p>
                  <p className="mr-[6px] text-[12px] text-body-gray-light line-through">
                    3,09 zł
                  </p>
                  <p className="text-[14px] text-[#F26D89] font-semibold align-bottom ">
                    {" "}
                    2,99 zł
                  </p>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex justify-end mb-2 ">
                  <FaRegHeart size={"20px"} color={"#DBDADC"} />
                </div>
                <div className="flex items-center">
                  <p className="text-[12px] text-body-gray-light">2 wzory</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-[400px]:mx-[2%]">
          <button className="flex justify-center w-[185px] max-[400px]:w-full py-2 px-5 bg-button-pink rounded-sm mx-auto">
            <p className="uppercase text-white">pokaż wszystkie</p>
          </button>
        </div>
      </section>

      {/* Advices */}
      <section className="mb-16">
        <div className="flex justify-center mb-[60px] max-[660px]:mb-5 max-[660px]:justify-start max-[660px]:mx-[2%]">
          <Heading>
            <h1 className="text-heading-1 max-[660px]:text-heading-phone ">
              Nasze ślubne porady
            </h1>
          </Heading>
        </div>

        <div className="grid grid-cols-4 max-w-7xl mb-10 mx-auto max-[1100px]:grid-cols-2 max-[1100px]:grid-rows-2 max-[1100px]:mb-5 max-[660px]:grid-cols-none">
          <div className="h-[355px] max-w-[300px] mx-3 max-[1100px]:mx-auto">
            <div className="h-[240px] bg-slate-300 mb-[14px]"></div>
            <div>
              <div className="mb-[14px]">
                <Heading>
                  <h2 className="text-[20px]">Zaplanuj swój ślub</h2>
                </Heading>
              </div>
              <div>
                <p className="text-[12px] text-body-gray-light ">
                  Wedding Planner - czy warto go zatrudnić i czym właściwie się
                  zajmuje?
                </p>
              </div>
            </div>
          </div>
          <div className="h-[355px] max-w-[300px] mx-3 max-[1100px]:mx-auto">
            <div className="h-[240px] bg-slate-300 mb-[14px]"></div>
            <div>
              <div className="mb-[14px]">
                <Heading>
                  <h2 className="text-[20px]">Zaplanuj swój ślub</h2>
                </Heading>
              </div>
              <div>
                <p className="text-[12px] text-body-gray-light ">
                  Wedding Planner - czy warto go zatrudnić i czym właściwie się
                  zajmuje?
                </p>
              </div>
            </div>
          </div>
          <div className="h-[355px] max-w-[300px] mx-3 max-[1100px]:mx-auto">
            <div className="h-[240px] bg-slate-300 mb-[14px]"></div>
            <div>
              <div className="mb-[14px]">
                <Heading>
                  <h2 className="text-[20px]">Zaplanuj swój ślub</h2>
                </Heading>
              </div>
              <div>
                <p className="text-[12px] text-body-gray-light ">
                  Wedding Planner - czy warto go zatrudnić i czym właściwie się
                  zajmuje?
                </p>
              </div>
            </div>
          </div>
          <div className="h-[355px] max-w-[300px] mx-3 max-[1100px]:mx-auto">
            <div className="h-[240px] bg-slate-300 mb-[14px]"></div>
            <div>
              <div className="mb-[14px]">
                <Heading>
                  <h2 className="text-[20px]">Zaplanuj swój ślub</h2>
                </Heading>
              </div>
              <div>
                <p className="text-[12px] text-body-gray-light ">
                  Wedding Planner - czy warto go zatrudnić i czym właściwie się
                  zajmuje?
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-[400px]:mx-[2%]">
          <button className="flex justify-center w-[185px] py-2 px-5 bg-button-pink rounded-sm mx-auto max-[400px]:w-full ">
            <p className="uppercase text-white">pokaż wszystkie</p>
          </button>
        </div>
      </section>
    </>
  );
};

export default HomePage;
