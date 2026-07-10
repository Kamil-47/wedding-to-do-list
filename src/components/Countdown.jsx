import React, { useEffect, useRef, useState } from "react";
import HeadingWhite from "../components/styles/HeadingWhite";
import { LuLogOut } from "react-icons/lu";
import { LuPenSquare } from "react-icons/lu";
import { GoArrowDown } from "react-icons/go";
import Personalize from "./Personalize.jsx";
import Counter from "./Counter.jsx";
import ScrollToTop from "./ScrollToTop.jsx";
import { Link } from "react-router-dom";
import BakcgroundImageDefault from "../assets/images/background-default.png";

const Countdown = ({ todos, completedTodos, notCompletedTodos }) => {
  const dialogRef = useRef(null);

  const [isActive, setIsActive] = useState(false);
  const [siteTitle, setSiteTitle] = useState(() => {
    const localTitle = localStorage.getItem("siteTitle");
    return localTitle
      ? JSON.parse(localTitle)
      : "Joanna i Jakub pobierają się za:";
  });
  useEffect(() => {
    localStorage.setItem("siteTitle", JSON.stringify(siteTitle));
  }, [siteTitle]);

  const [date, setDate] = useState(() => {
    const localDate = localStorage.getItem("date");
    return localDate ? JSON.parse(localDate) : "2025-01-30";
  });
  useEffect(() => {
    localStorage.setItem("date", JSON.stringify(date));
  }, [date]);

  const [backgroundPhoto, setBackgroundPhoto] = useState(() => {
    const localBackgroundPhoto = localStorage.getItem("backgroundPhoto");
    try {
      const parsed = JSON.parse(localBackgroundPhoto);
      return parsed ?? BakcgroundImageDefault;
    } catch {
      return BakcgroundImageDefault;
    }
  });
  useEffect(() => {
    localStorage.setItem("backgroundPhoto", JSON.stringify(backgroundPhoto));
  }, [backgroundPhoto]);

  const [progress, setProgress] = useState("");
  const [tasksLeft, setTasksLeft] = useState("");
  const [stringRemaining, setStringRemaining] = useState("");
  const [stringLeft, setStringLeft] = useState("");

  useEffect(() => {
    const percentage = Math.floor((completedTodos.length / todos.length) * 100);
    setProgress(percentage > 0 ? percentage : 0);

    const left = notCompletedTodos.length;
    setTasksLeft(left);

    const changingNumber = left % 10;

    setStringRemaining(() => {
      if (
        changingNumber === 2 ||
        changingNumber === 3 ||
        changingNumber === 4
      ) {
        return "Pozostały";
      } else return "Pozostało";
    });

    setStringLeft(() => {
      if (left === 1) {
        return "zadanie";
      } else if (
        changingNumber === 2 ||
        changingNumber === 3 ||
        changingNumber === 4
      ) {
        return "zadania";
      } else return "zadań";
    });
  }, [notCompletedTodos]);

  return (
    <>
      <Personalize
        dialogRef={dialogRef}
        isActive={isActive}
        setIsActive={setIsActive}
        siteTitle={siteTitle}
        setSiteTitle={setSiteTitle}
        date={date}
        setDate={setDate}
        backgroundPhoto={backgroundPhoto}
        setBackgroundPhoto={setBackgroundPhoto}
      />
      <ScrollToTop />
      <section
        style={{
          backgroundImage: `url(${backgroundPhoto})`,
        }}
        className={`text-white h-screen bg-cover bg-center bg-black bg-opacity-50 mb-16 ${
          isActive ? "show-personalize-menu" : ""
        }`}
      >
        <div className="flex flex-col justify-evenly w-full h-full bg-black/45">
          <div className="mx-auto max-w-screen-xl w-5/6 flex items-center justify-end mb-14 mt-3">
            {/* Main Icons */}
            <div className="max-[650px]:hidden">
              <Link to="/logout">
                <button className="mr-3 py-2 px-5 border border-white/60 solid rounded-sm uppercase hover:bg-white hover:text-black transition">
                  <LuLogOut size={"22px"} className="inline mr-2 align-top" />
                  wyloguj
                </button>
              </Link>
              <button
                onClick={() => {
                  setIsActive(!isActive);
                }}
                className="py-2 px-5 bg-button-pink rounded-sm uppercase toggle-aside hover:bg-white hover:border-white hover:text-[#F26D89] transition"
              >
                <LuPenSquare className="inline mr-2 text-2xl align-top" />
                personalizuj
              </button>
            </div>

            {/* -- Small ones */}
            <div className="max-[650px]:block hidden">
              <Link to="/logout">
                <button className="mr-3 p-2 border w-[40px] h-[40px] border-white/60 solid rounded-sm uppercase">
                  <LuLogOut size={"22px"} className="inline align-top" />
                </button>
              </Link>
              <button
                onClick={() => {
                  setIsActive(!isActive);
                }}
                className="p-2 bg-button-pink rounded-sm uppercase"
              >
                <LuPenSquare size={"24px"} className="inline align-top" />
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center h-2/5 max-[850px]:mx-[2%]">
            <HeadingWhite>
              <p className="text-heading-2 text-center max-[1000px]:text-[28px] max-[650px]:text-heading-phone">
                {siteTitle}
              </p>
            </HeadingWhite>
            {/* Licznik */}
            <Counter date={date} setDate={setDate} />
          </div>

          <div className="flex flex-col items-center ">
            <HeadingWhite>
              <p className="text-[15px] mb-3">Gotowość do ślubu:</p>
            </HeadingWhite>
            <p className="text-[30px] mb-6">{progress}%</p>

            <div className="max-[450px]:w-[96%] w-[400px] h-2.5 rounded-full bg-[#FFFFFF33] backdrop-blur-sm mb-6 ">
              <div
                style={{
                  width: `${progress}%`,
                }}
                className={`h-2.5 bg-gradient-to-r from-progress-light to-progess-dark rounded-full`}
              ></div>
            </div>

            <p className="text-xs mb-10">
              {stringRemaining} {tasksLeft} {stringLeft} do skreślenia
            </p>

            <a href="#list">
              <button className="bg-white/30 rounded-full py-1.5 px-1.5">
                <GoArrowDown size={"30px"} />
              </button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Countdown;
