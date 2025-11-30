import React, { useEffect, useState } from "react";
import ToDoListAll from "../components/ToDoListAll";

const AllTasksPage = () => {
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

  const notCompletedTodos = todos.filter(
    (todo) => todo && todo.completed === false
  );

  return (
    <ToDoListAll
      todos={todos}
      setTodos={setTodos}
      index={index}
      setIndex={setIndex}
      completed={completed}
      setCompleted={setCompleted}
      completedTodos={completedTodos}
      notCompletedTodos={notCompletedTodos}
      localData={localData}
      defaultTasks={defaultTasks}
    />
  );
};

export default AllTasksPage;
