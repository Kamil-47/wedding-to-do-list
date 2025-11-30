"use client";
import React, { useEffect, useRef, useState } from "react";
import Heading from "../components/styles/Heading";
import { FiPlus } from "react-icons/fi";
import List from "../components/List";
import ControlButtons from "./ControlButtons";
import { TbDownload } from "react-icons/tb";
import Share from "./Share";
import { Link } from "react-router-dom";

const ToDoList = ({
  todos,
  setTodos,
  index,
  setIndex,
  completed,
  setCompleted,
  completedListItems,
  notCompletedTodos,
  setNotCompletedTodos,
  listItems,
  defaultTasks,
  handleAddTodoUnder,
  movingTodos,
  updateMovingTodos,
  mainListItems,
  handleOnDragEnd,
}) => {
  const dialogRef = useRef(null);

  const [openedCategory, setOpenedCategory] = useState(true);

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
    updateMovingTodos(notCompletedTodos);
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

  return (
    <>
      {/* Share pop-up */}
      <dialog
        ref={dialogRef}
        className="border rounded-sm shadow-share backdrop:bg-black/30 max-[570px]:w-full"
      >
        <Share dialogRef={dialogRef} />
      </dialog>

      <section id="list" className="mx-auto pt-12 mb-14">
        <div className="max-w-[800px] max-[700px]:max-w-auto mx-auto mb-8 max-[700px]:mb-3 max-[850px]:mx-[2%] ">
          <div className="flex items-center justify-between mb-4">
            {/* Tytuł */}
            <Heading>
              <h1 className="text-heading-1 max-[700px]:text-heading-phone">
                Lista ślubna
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
          {/* Podtytuł */}
          <p className="max-[700px]:hidden text-body-gray-light">
            Lista ślubna pomoże Ci zorganizować wszystko, czego potrzebujesz na
            swoje wesele! <br />
            Edytuj pola klikając na nie, dodawaj nowe lub duplikuj jeśli chcesz!
          </p>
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
            ukończone ({completedListItems.length})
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

        <List
          todos={todos}
          setTodos={setTodos}
          index={index}
          setIndex={setIndex}
          completed={completed}
          setCompleted={setCompleted}
          openedCategory={openedCategory}
          openedList={openedList}
          completedListItems={completedListItems}
          notCompletedTodos={notCompletedTodos}
          setNotCompletedTodos={setNotCompletedTodos}
          mainListItems={mainListItems}
          listItems={listItems}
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
            to="/tasks"
            className="flex justify-center w-[160px] max-[400px]:w-full mx-auto bg-button-pink rounded-smdrop-shadow-3xl rounded-sm"
          >
            <button className="w-[160px] max-[400px]:w-full py-2 px-5 uppercase text-white border-2 border-button-pink hover:bg-white hover:border-button-pink hover:text-[#F26D89] transition rounded-sm">
              pokaż więcej
            </button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default ToDoList;
