import React, { useState, useEffect, useRef, createContext, act } from "react";
import Checkbox from "@mui/material/Checkbox";
import { LuMenu } from "react-icons/lu";
import { FiMoreVertical } from "react-icons/fi";
import IconButton from "@mui/material/IconButton";
import { styled, createTheme, ThemeProvider } from "@mui/material/styles";
import { blueGrey } from "@mui/material/colors";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { FiPlus } from "react-icons/fi";
import OutlinedInput from "@mui/material/OutlinedInput";
import CustomizedMenu from "./CustomizedMenu";
import { motion, AnimatePresence } from "framer-motion";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { editTodo, handleBlur, toggleComplete, generateUniqueId } from "./";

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

const CustomOutlinedInput = styled(OutlinedInput)(({ theme }) => ({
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
}));

const theme = createTheme({
  palette: {
    primary: {
      main: blueGrey[800],
    },
  },
});

export function MainList({
  todos,
  setTodos,
  index,
  setIndex,
  completed,
  setCompleted,
  openedCategory,
  openedList,
  completedTodos,
  notCompletedTodos,
  handleAddTodoUnder,
  handleOnDragEnd,
  handleBlur,
  toggleComplete,
  editTodo,
  movingTodos,
  value,
  setValue,
}) {
  const mainListItems = notCompletedTodos.map((task, index) => (
    <li
      className="flex cursor-pointer max-w-[800px] max-[850px]:max-w-auto"
      key={task.id}
    >
      {/* Task */}
      <div
        className={`flex justify-between items-center justify-self-center w-[800px] max-[850px]:w-screen h-[72px] border-y border-border-gray hover:bg-[#FCFCFC] ${
          task.isEditing ? "editing" : ""
        }`}
      >
        <div className="flex justify-start w-1/2 max-[700px]:w-full ">
          <Checkbox
            onClick={(e) => toggleComplete(task.id, e.target.checked)}
            sx={{
              color: "#DBDADC",
              "&.Mui-checked": {
                color: "#F26D89",
              },
            }}
          />

          {/* Edycja */}
          <div
            onClick={() => editTodo(task.id, task.title)}
            className="flex items-center w-full ml-4 cursor-text"
          >
            {task.isEditing ? (
              <CustomOutlinedInput
                value={value}
                onChange={(e) => setValue(e.target.value)}
                autoFocus
                onBlur={handleBlur}
                fullWidth
                placeholder="Opisz swoje zadanie..."
              />
            ) : (
              <div
                className={
                  task.completed
                    ? "line-through decoration-1 decoration-body-gray"
                    : ""
                }
              >
                {task.title}
              </div>
            )}
          </div>
        </div>

        {/* Akcje listy */}
        <div className="menu-options opacity-0 absolute right-[-120px] max-[1050px]:right-0 max-[700px]:hidden">
          <ThemeProvider theme={theme}>
            <MyToolTip
              color="primary"
              title="Jeszcze nie działam"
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
                <LuMenu size={"24px"} />
              </IconButton>
            </MyToolTip>
            <MyToolTip
              color="primary"
              title="Dodaj nowe zadanie poniżej"
              placement="top"
              arrow
            >
              <IconButton
                onClick={() => handleAddTodoUnder(task.id)}
                sx={{
                  "&.MuiIconButton-root": {
                    color: "#746E78",
                  },
                }}
              >
                <FiPlus size={"24px"} />
              </IconButton>
            </MyToolTip>
            <MyToolTip title="Menu" placement="top" arrow>
              <IconButton
                sx={{
                  "&.MuiIconButton-root": {
                    color: "#746E78",
                  },
                }}
              >
                <div className="relative">
                  <CustomizedMenu
                    editTodo={editTodo}
                    id={task.id}
                    taskName={task.title}
                    index={index}
                    setIndex={setIndex}
                    todos={todos}
                    setTodos={setTodos}
                    size={"24px"}
                  />
                </div>
              </IconButton>
            </MyToolTip>
          </ThemeProvider>
        </div>

        {/* -- Phone 'More Icon' */}
        <div className="hidden max-[700px]:block mr-4">
          <IconButton
            sx={{
              "&.MuiIconButton-root": {
                color: "#302836",
              },
            }}
          >
            <CustomizedMenu
              editTodo={editTodo}
              id={task.id}
              taskName={task.title}
              index={index}
              setIndex={setIndex}
              todos={todos}
              setTodos={setTodos}
              size={"24px"}
            />
          </IconButton>
        </div>
      </div>
    </li>
  ));
  const listItems = mainListItems.slice(0, 10);

  return listItems;
}

export function CompletedList({
  todos,
  setTodos,
  index,
  setIndex,
  completed,
  setCompleted,
  openedCategory,
  openedList,
  completedTodos,
  notCompletedTodos,
  handleAddTodoUnder,
  handleOnDragEnd,
  handleBlur,
  toggleComplete,
  editTodo,
}) {
  const completedListItems = completedTodos.map((task) => (
    <li
      className="flex cursor-pointer max-w-[800px] max-[850px]:max-w-auto"
      key={task.id}
    >
      {/* Task */}
      <div className="flex justify-between items-center justify-self-center w-[800px] max-[850px]:w-screen h-[72px] border-y border-border-gray">
        <div className="flex justify-center">
          <Checkbox
            checked
            onClick={(e) => toggleComplete(task.id, e.target.checked)}
            sx={{
              color: "#DBDADC",
              "&.Mui-checked": {
                color: "#F26D89",
              },
            }}
          />
          <div
            className={
              task && task.completed
                ? "line-through decoration-1 decoration-body-gray flex items-center ml-5 cursor-text"
                : "flex items-center ml-5 cursor-text"
            }
          >
            {task.title}
          </div>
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
          <Tooltip title="Dodaj nowe zadanie poniżej" placement="top" arrow>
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

        {/* -- Phone More Icon */}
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
  ));

  return completedListItems;
}
