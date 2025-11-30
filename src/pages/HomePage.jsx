import React, { useEffect, useState } from "react";
import Countdown from "../components/Countdown";
import ToDoList from "../components/ToDoList";
import Wishes from "../components/Wishes";
import Advice from "../components/Advice";
import DragDropList from "../components/DragDropList";
import Checkbox from "@mui/material/Checkbox";
import { LuMenu } from "react-icons/lu";
import IconButton from "@mui/material/IconButton";
import { styled, createTheme, ThemeProvider } from "@mui/material/styles";
import { blueGrey } from "@mui/material/colors";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { FiPlus } from "react-icons/fi";
import OutlinedInput from "@mui/material/OutlinedInput";
import CustomizedMenu from "../components/CustomizedMenu";
import { Draggable } from "react-beautiful-dnd";

const HomePage = () => {
  const defaultTasks = [
    {
      id: 1,
      title: "Kupienie zaproszeń",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 2,
      title: "Rezerwacja sali weselnej",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 3,
      title: "Zamówienie sukni ślubnej",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 4,
      title: "Zakup garnituru dla pana młodego",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 5,
      title: "Wybór daty ślubu",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 6,
      title: "Ustalenie listy gości",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 7,
      title: "Wybór motywu przewodniego wesela",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 8,
      title: "Zamówienie tortu weselnego",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 9,
      title: "Dekoracje sali weselnej",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 10,
      title: "Organizacja transportu dla gości",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 11,
      title: "Zamówienie oprawy muzycznej",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 12,
      title: "Wybór menu na wesele",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 13,
      title: "Rezerwacja fotografa i kamerzysty",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 14,
      title: "Przygotowanie pierwszego tańca",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 15,
      title: "Zaplanowanie podróży poślubnej",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 16,
      title: "Wybór obrączek ślubnych",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 17,
      title: "Zorganizowanie próbnego makijażu",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 18,
      title: "Zaproszenie księdza na wesele",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 19,
      title: "Rezerwacja noclegu dla gości",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 20,
      title: "Wybór atrakcji dla dzieci",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 21,
      title: "Przygotowanie listy prezentów",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 22,
      title: "Zakup drobnych upominków dla gości",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 23,
      title: "Ustalenie harmonogramu wesela",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 24,
      title: "Wynajem samochodu do ślubu",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 25,
      title: "Zorganizowanie wieczoru panieńskiego",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 26,
      title: "Zorganizowanie wieczoru kawalerskiego",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 27,
      title: "Próba generalna ceremonii ślubnej",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 28,
      title: "Zamówienie kwiatów na ceremonię",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 29,
      title: "Zorganizowanie konsultacji z florystą",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 30,
      title: "Przygotowanie przemówień dla świadków",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 31,
      title: "Ustalenie szczegółów z zespołem muzycznym",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 32,
      title: "Stworzenie planu usadzenia gości",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 33,
      title: "Zorganizowanie pokazu fajerwerków",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 34,
      title: "Przygotowanie podziękowań dla rodziców",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 35,
      title: "Próba fryzury ślubnej",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 36,
      title: "Zakup akcesoriów ślubnych",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 37,
      title: "Przygotowanie dokumentów do USC",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 38,
      title: "Ustalenie budżetu na wesele",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 39,
      title: "Sprawdzenie dostępności DJ-a",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 40,
      title: "Zamówienie księgi gości",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 41,
      title: "Wybór alkoholu na wesele",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 42,
      title: "Ustalenie szczegółów cateringu",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 43,
      title: "Spotkanie z konsultantem ślubnym",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 44,
      title: "Zakup wstążek do dekoracji",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 45,
      title: "Zamówienie kartek z podziękowaniami",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 46,
      title: "Przygotowanie playlisty na wesele",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 47,
      title: "Rezerwacja fryzjera na dzień ślubu",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 48,
      title: "Próba generalna pierwszego tańca",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 49,
      title: "Rezerwacja miejsca na sesję zdjęciową",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 50,
      title: "Zamówienie personalizowanych dodatków",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 51,
      title: "Przygotowanie kart informacyjnych",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 52,
      title: "Sprawdzenie wszystkich rezerwacji",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 53,
      title: "Zorganizowanie próby zespołu muzycznego",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
    {
      id: 54,
      title: "Ustalenie dekoracji kościoła",
      isEditing: false,
      completed: false,
      activeHoverEffect: false,
      searched: true,
    },
  ];
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const localData = localStorage.getItem("todos");
  const [todos, setTodos] = useState(() => {
    return localData ? JSON.parse(localData) : [];
  });
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const [index, setIndex] = useState(() => {
    const localIndex = localStorage.getItem("index");
    return localIndex ? JSON.parse(localIndex) : 54;
  });
  useEffect(() => {
    localStorage.setItem("index", JSON.stringify(index));
  }, [index]);

  const [completed, setCompleted] = useState(false);

  const completedTodos = todos.filter(
    (todo) => todo && todo.completed === true
  );
  const [notCompletedTodos, setNotCompletedTodos] = useState(() => {
    return todos.filter((todo) => todo && todo.completed === false);
  });
  useEffect(() => {
    const tasks = todos.filter((todo) => todo && todo.completed === false);
    setNotCompletedTodos(tasks);
  }, [todos]);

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

  //! NOWE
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

  const [id, setId] = useState("");
  const [value, setValue] = useState("");
  const [removingTask, setRemovingTask] = useState(null);

  const toggleComplete = (index, completed) => {
    setRemovingTask(index);
    setTimeout(() => {
      setTodos((currentTodos) => {
        return currentTodos.map((todo) => {
          if (todo.id === index) {
            return { ...todo, completed };
          }
          return todo;
        });
      }, 100);
      setRemovingTask(null);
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

  // const mainListItems = notCompletedTodos.map((task, index) => {
  //   return (
  //     <li
  //       className={`${
  //         removingTask === task.id ? "removing" : ""
  //       } parent relative flex max-w-[800px] max-[850px]:max-w-auto`}
  //     >
  //       {/* Task */}
  //       <div
  //         className={`flex justify-between items-center justify-self-center w-[800px] max-[850px]:w-screen h-[72px] border-y border-border-gray hover:bg-[#FCFCFC] ${
  //           task.isEditing ? "editing" : ""
  //         }`}
  //       >
  //         <div className="flex justify-start w-1/2 max-[700px]:w-full ">
  //           <Checkbox
  //             onClick={(e) => toggleComplete(task.id, e.target.checked)}
  //             sx={{
  //               color: "#DBDADC",
  //               "&.Mui-checked": {
  //                 color: "#F26D89",
  //               },
  //             }}
  //           />

  //           {/* Edycja */}
  //           <div
  //             onClick={() => editTodo(task.id, task.title)}
  //             className="flex items-center w-full ml-4 cursor-text"
  //           >
  //             {task.isEditing ? (
  //               <CustomOutlinedInput
  //                 value={value}
  //                 onChange={(e) => setValue(e.target.value)}
  //                 autoFocus
  //                 onBlur={handleBlur}
  //                 fullWidth
  //                 placeholder="Opisz swoje zadanie..."
  //               />
  //             ) : (
  //               <div
  //                 className={
  //                   task.completed
  //                     ? "line-through decoration-1 decoration-body-gray"
  //                     : ""
  //                 }
  //               >
  //                 {task.title}
  //               </div>
  //             )}
  //           </div>
  //         </div>

  //         {/* Akcje listy */}
  //         <div className="menu-options opacity-0 absolute right-[-120px] max-[1050px]:right-0 max-[700px]:hidden">
  //           <ThemeProvider theme={theme}>
  //             <MyToolTip
  //               color="primary"
  //               title="Przesuń zadanie góra / dół"
  //               placement="top"
  //               arrow
  //             >
  //               <IconButton
  //                 sx={{
  //                   "&.MuiIconButton-root": {
  //                     color: "#746E78",
  //                   },
  //                 }}
  //               >
  //                 <LuMenu size={"24px"} />
  //               </IconButton>
  //             </MyToolTip>
  //             <MyToolTip
  //               color="primary"
  //               title="Dodaj nowe zadanie poniżej"
  //               placement="top"
  //               arrow
  //             >
  //               <IconButton
  //                 onClick={() => handleAddTodoUnder(task.id)}
  //                 sx={{
  //                   "&.MuiIconButton-root": {
  //                     color: "#746E78",
  //                   },
  //                 }}
  //               >
  //                 <FiPlus size={"24px"} />
  //               </IconButton>
  //             </MyToolTip>
  //             <MyToolTip title="Menu" placement="top" arrow>
  //               <IconButton
  //                 sx={{
  //                   "&.MuiIconButton-root": {
  //                     color: "#746E78",
  //                   },
  //                 }}
  //               >
  //                 <div className="relative">
  //                   <CustomizedMenu
  //                     editTodo={editTodo}
  //                     id={task.id}
  //                     taskName={task.title}
  //                     index={index}
  //                     setIndex={setIndex}
  //                     todos={todos}
  //                     setTodos={setTodos}
  //                     size={"24px"}
  //                   />
  //                 </div>
  //               </IconButton>
  //             </MyToolTip>
  //           </ThemeProvider>
  //         </div>

  //         {/* -- Phone 'More Icon' */}
  //         <div className="hidden max-[700px]:block mr-4">
  //           <IconButton
  //             sx={{
  //               "&.MuiIconButton-root": {
  //                 color: "#302836",
  //               },
  //             }}
  //           >
  //             <CustomizedMenu
  //               editTodo={editTodo}
  //               id={task.id}
  //               taskName={task.title}
  //               index={index}
  //               setIndex={setIndex}
  //               todos={todos}
  //               setTodos={setTodos}
  //               size={"24px"}
  //             />
  //           </IconButton>
  //         </div>
  //       </div>
  //     </li>
  //   );
  // });
  // const listItems = mainListItems.slice(0, 10);

  const completedListItems = completedTodos.map((task) => (
    <li className="flex max-w-[800px] max-[850px]:max-w-auto" key={task.id}>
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
      </div>
    </li>
  ));

  return (
    <>
      <Countdown
        todos={todos}
        completedTodos={completedTodos}
        notCompletedTodos={notCompletedTodos}
      />
      <ToDoList
        todos={todos}
        setTodos={setTodos}
        index={index}
        setIndex={setIndex}
        completed={completed}
        setCompleted={setCompleted}
        completedListItems={completedListItems}
        notCompletedTodos={notCompletedTodos}
        // setNotCompletedTodos={setNotCompletedTodos}
        // mainListItems={mainListItems}
        // listItems={listItems}
        defaultTasks={defaultTasks}
        handleAddTodoUnder={handleAddTodoUnder}
      />
      <Wishes />
      <Advice />
    </>
  );
};
export default HomePage;
