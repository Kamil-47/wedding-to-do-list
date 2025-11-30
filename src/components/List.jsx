// import React, { useState, useEffect, useRef, createContext, act } from "react";
// import Checkbox from "@mui/material/Checkbox";
// import { LuMenu } from "react-icons/lu";
// import { FiMoreVertical } from "react-icons/fi";
// import IconButton from "@mui/material/IconButton";
// import { styled, createTheme, ThemeProvider } from "@mui/material/styles";
// import { blueGrey } from "@mui/material/colors";
// import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
// import OutlinedInput from "@mui/material/OutlinedInput";
// import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
// import { listItemIconClasses } from "@mui/material";
// import { MainList } from "./Listing";

// const List = ({
//   todos,
//   setTodos,
//   index,
//   openedCategory,
//   openedList,
//   notCompletedTodos,
//   setNotCompletedTodos,
//   completedListItems,
//   listItems,
//   handleOnDragEnd,
//   movingTodos,
//   updateMovingTodos,
//   mainListItems,
// }) => {
//   function generateUniqueId() {
//     return "id-" + Math.random().toString(36).substr(2, 9);
//   }

//   return (
//     <>
//       <div className="w-min mx-auto mb-[6px] border-y border-border-gray">
//         <ul className="flex flex-col items-center text-body-gray mx-auto">
//           <MainList
//             todos={todos}
//             setTodos={setTodos}
//             index={index}
//             openedCategory={openedCategory}
//             openedList={openedList}
//             completedListItems={completedListItems}
//             notCompletedTodos={notCompletedTodos}
//             setNotCompletedTodos={setNotCompletedTodos}
//             mainListItems={mainListItems}
//             listItems={listItems}
//           />
//         </ul>
//       </div>
//     </>
//   );
// };

// export default List;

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
import { DragDropContext } from "react-beautiful-dnd";

const List = ({
  todos,
  setTodos,
  index,
  setIndex,
  completed,
  setCompleted,
  openedCategory,
  openedList,
  completedTodos,
  completedListItems,
  notCompletedTodos,
}) => {
  const [id, setId] = useState("");
  const [value, setValue] = useState("");
  const [activeIndex, setActiveIndex] = useState(null);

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

  //! Funkcje
  const toggleComplete = (index, completed) => {
    setTodos((currentTodos) => {
      return currentTodos.map((todo) => {
        if (todo.id === index) {
          return { ...todo, completed };
        }
        return todo;
      });
    });
  };

  const editTodo = (index, title) => {
    setValue(title);
    setId(index);

    setTodos(
      todos.map((task) =>
        index === task.id ? { ...task, isEditing: true } : task
      )
    );
  };
  const handleBlur = () => {
    setTodos(
      todos.map((task) =>
        task.id === id ? { ...task, title: value, isEditing: false } : task
      )
    );
  };

  function generateUniqueId() {
    return "id-" + Math.random().toString(36).substr(2, 9);
  }

  const handleAddTodoUnder = (taskId) => {
    const arrayIndex = todos.findIndex((todo) => todo.id === taskId) + 1;

    const newTask = {
      id: generateUniqueId(),
      title: "",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    };

    const addTodoUnder = () => {
      setTodos((prevTodos) => {
        return [
          ...prevTodos.slice(0, arrayIndex),
          { ...newTask },
          ...prevTodos.slice(arrayIndex),
        ];
      });
    };

    setIndex(index + 1);
    addTodoUnder();
  };

  const mainListItems = notCompletedTodos.map(
    (task) =>
      task.searched && (
        <li
          className={`parent relative flex cursor-pointer max-w-[800px] max-[850px]:max-w-auto`}
          key={task.id}
        >
          {/* Task */}
          <div
            className={`flex justify-between items-center justify-self-center w-[800px] max-[850px]:w-screen h-[72px] border-y border-border-gray hover:bg-[#FCFCFC] ${
              task.isEditing ? "editing" : ""
            }`}
          >
            <div className="flex justify-start w-1/2">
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
            <div className="menu-options opacity-0 absolute right-[-80px] max-[1050px]:right-0 max-[700px]:hidden">
              <ThemeProvider theme={theme}>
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
            <div className="max-[850px]:block hidden mr-4">
              <IconButton
                sx={{
                  "&.MuiIconButton-root": {
                    color: "#302836",
                  },
                }}
              >
                <FiMoreVertical size={"24px"} />
              </IconButton>
            </div>
          </div>
        </li>
      )
  );
  const listItems = mainListItems.slice(0, 10);

  return (
    <>
      <div className="w-min mx-auto mb-[6px] border-y border-border-gray">
        <ul
          className={`${
            openedCategory ? "flex" : "hidden"
          } flex-col items-center text-body-gray mx-auto`}
        >
          {openedList ? listItems : <></>}
        </ul>
        <ul
          className={`${
            !openedCategory ? "flex" : "hidden"
          } flex-col items-center text-body-gray mx-auto`}
        >
          {openedList ? completedListItems : <></>}
        </ul>
      </div>
    </>
  );
};

export default List;
