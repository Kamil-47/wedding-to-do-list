"use client";
import React, { useEffect, useRef, useState } from "react";
import Heading from "../components/styles/Heading";
import { FiPlus } from "react-icons/fi";
import ControlButtons from "./ControlButtons";
import { TbDownload } from "react-icons/tb";
import Share from "./Share";
import { Link } from "react-router-dom";
import OutlinedInput from "@mui/material/OutlinedInput";
import { styled } from "@mui/material/styles";
import ListAll from "./ListAll";
import { IoReturnUpBack } from "react-icons/io5";
import ScrollToTop from "./ScrollToTop";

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
    color: "#aaaaaa",
    fontWeight: "bold",
    opacity: 1,
  },
  input: {
    fontFamily: "Lato",
    fontSize: "12px",
  },
}));

const ToDoListAll = ({
  todos,
  setTodos,
  index,
  setIndex,
  completed,
  setCompleted,
  completedTodos,
  notCompletedTodos,
  defaultTasks,
}) => {
  const dialogRef = useRef(null);

  const [openedCategory, setOpenedCategory] = useState(true);
  const [value, setValue] = useState("");

  const [openedList, setOpenedList] = useState(() => {
    const localOpenedList = localStorage.getItem("openedList");
    return localOpenedList ? JSON.parse(localOpenedList) : false;
  });
  useEffect(() => {
    localStorage.setItem("openedList", JSON.stringify(openedList));
  }, [openedList]);

  const activeClass =
    "flex justify-center items-center h-7 my-auto rounded uppercase bg-white shadow-1 text-body-gray";

  const normalClass =
    "flex justify-center items-center h-7 my-auto rounded text-body-gray-light uppercase transition duration-200 hover:bg-[#EDEDED] ";

  const loadData = () => {
    setTodos(defaultTasks);
    setOpenedList(true);
  };

  const handleAddTask = () => {
    setIndex(index + 1);
    const newTask = {
      id: ++index,
      title: "",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    };
    setTodos([newTask, ...todos]);
  };

  const setTodosFiltered = (passedValue) => {
    setValue(passedValue);
    const filteredListItems = todos.filter((todo) => {
      const title = todo.title;
      const show = title.toLowerCase().includes(passedValue.toLowerCase());
      todo.searched = show;
      return todo;
    });
  };

  return (
    <>
      {/* Share pop-up */}
      <dialog
        ref={dialogRef}
        className="border rounded-sm shadow-share backdrop:bg-black/30 max-[570px]:w-full"
      >
        <Share dialogRef={dialogRef} />
      </dialog>

      <ScrollToTop />

      <Link
        className="fixed top-[2%] left-[2%] rounded-full shadow-return"
        to="/"
      >
        <button className="rounded-full py-2 px-2">
          <IoReturnUpBack size={"30px"} color="#F26D89" />
        </button>
      </Link>
      <section id="list" className="mx-auto pt-12 mb-14">
        <div className="max-w-[800px] max-[700px]:max-w-auto mx-auto mb-8 max-[700px]:mb-3 max-[850px]:mx-[2%] ">
          <div className="flex items-center justify-between mb-4">
            {/* Tytuł */}
            <Heading>
              <h1 className="text-heading-1 max-[700px]:text-heading-phone">
                Wyszukiwarka
              </h1>
            </Heading>

            {/* Control Buttons */}
            <ControlButtons
              dialogRef={dialogRef}
              todos={todos}
              setTodos={setTodos}
              index={index}
              setIndex={setIndex}
            />
          </div>
          {/* Podtytuł + wyszukiwarka */}
          <div className="flex justify-between items-center">
            <p className="max-[700px]:hidden w-3/5 text-body-gray-light ">
              Wyszukiwarka pomoże ci znaleźć zadanie, którego szukasz. <br />
              Wpisz słowa klucze, a dopasowane zadania wyświetlą się poniżej.
            </p>
            <div className="w-2/5 max-[700px]:w-[250px] ">
              <CustomOutlinedInput
                type="text"
                value={value}
                onChange={(e) => setTodosFiltered(e.target.value)}
                fullWidth
                placeholder="Szukaj..."
                id="outlined-title"
                name="title"
              />
            </div>
          </div>
        </div>

        {/* Wybierz listę */}
        <div className="grid grid-cols-2 gap-1 h-10 max-w-[800px] max-[850px]:max-w-auto mx-auto max-[850px]:mx-[2%] mb-8 px-1.5 bg-bgc-gray rounded-md text-xs uppercase">
          <button
            onClick={() => {
              if (openedCategory) return;
              setOpenedCategory(!openedCategory);
            }}
            className={openedCategory ? activeClass : normalClass}
          >
            do wykonania ({notCompletedTodos.length})
          </button>
          <button
            onClick={() => {
              if (!openedCategory) return;
              setOpenedCategory(!openedCategory);
            }}
            className={openedCategory ? normalClass : activeClass}
          >
            ukończone ({completedTodos.length})
          </button>
        </div>

        {/* Lista */}
        {!openedList ? (
          <div className=" flex items-center h-[350px] ">
            <button
              onClick={() => loadData()}
              className="flex justify-center max-[400px]:w-full py-2 px-5 bg-button-pink rounded-sm mx-auto drop-shadow-3xl"
            >
              <div className="flex">
                <TbDownload color="white" size={"24px"} className="mr-2 p" />
                <p className="uppercase text-white">Załaduj zadania</p>
              </div>
            </button>
          </div>
        ) : (
          <></>
        )}

        <ListAll
          todos={todos}
          setTodos={setTodos}
          index={index}
          setIndex={setIndex}
          completed={completed}
          setCompleted={setCompleted}
          openedCategory={openedCategory}
          openedList={openedList}
          completedTodos={completedTodos}
          notCompletedTodos={notCompletedTodos}
        />

        <div className="max-[850px]:mx-[2%] ">
          <a href="#list">
            <button
              onClick={() => handleAddTask()}
              className="flex justify-center items-center h-6 w-[800px] max-[850px]:w-full bg-[#FEF4F6] hover:bg-[#F5EBED] border-2 border-dashed border-button-pink rounded-[5px] mb-5 mx-auto transition duration-300 "
            >
              <FiPlus size={"20px"} color="#F26D89" />
            </button>
          </a>
          <Link
            to="/"
            className="flex justify-center w-[160px] max-[400px]:w-full mx-auto bg-button-pink rounded-smdrop-shadow-3xl rounded-sm"
          >
            <button className="w-[160px] max-[400px]:w-full py-2 px-5 uppercase text-white border-2 border-button-pink hover:bg-white hover:border-button-pink hover:text-[#F26D89] transition rounded-sm">
              wróć
            </button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default ToDoListAll;
