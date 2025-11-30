import React, { useState } from "react";
import { FiShare2 } from "react-icons/fi";
import { FiPlus } from "react-icons/fi";

const ControlButtons = ({ todos, setTodos, index, setIndex, dialogRef }) => {
  const [value, setValue] = useState("");

  const addTodo = () => {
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
      <div className="max-[700px]:hidden block">
        <button
          onClick={() => dialogRef.current.showModal()}
          className="share-button mr-2.5 py-3 px-5 border-2 solid border-border-gray rounded-full uppercase text-body-gray transition hover:bg-[#746E78] hover:text-white hover:border-[#746E78] "
        >
          <FiShare2
            size={"24px"}
            className="share-icon inline mr-2 align-top text-[#7F7A82]"
          />
          udostępnij
        </button>
        <button
          onClick={() => addTodo()}
          className="py-3 px-5 bg-button-pink rounded-full uppercase text-white shadow-2 border-2 border-button-pink hover:bg-white hover:border-button-pink hover:text-[#F26D89] transition "
        >
          <FiPlus size={"24px"} className="inline mr-2 align-top" />
          dodaj zadanie
        </button>
      </div>

      {/* -- Small ones */}
      <div className="max-[700px]:block hidden ">
        <button
          onClick={() => dialogRef.current.showModal()}
          className="p-[10px] mr-2 border-2 solid border-border-gray rounded-full uppercase text-body-gray"
        >
          <FiShare2
            size={"24px"}
            color="#4F4854"
            className="inline ml-[-1px] align-top"
          />
        </button>
        <button
          onClick={() => addTodo()}
          className="p-[10px] bg-button-pink rounded-full uppercase text-white shadow-2"
        >
          <FiPlus
            size={"24px"}
            color="white"
            className="inline ml-[-1px] align-top "
          />
        </button>
      </div>
    </>
  );
};

export default ControlButtons;
