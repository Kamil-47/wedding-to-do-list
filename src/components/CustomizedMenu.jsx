import React, { useState } from "react";
import { styled } from "@mui/material/styles";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { LuPenSquare } from "react-icons/lu";
import { LuCopy } from "react-icons/lu";
import { LuTrash2 } from "react-icons/lu";
import { FiMoreVertical } from "react-icons/fi";

const StyledMenu = styled(Menu)(({ theme }) => ({
  "& .MuiPaper-root": {
    width: "173px",
    border: "2px solid #DBDADC",
    borderRadius: 2,
    boxShadow: "0px 0px 20px 0px #30283614",
  },
}));

const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
  color: "#302836",
  fontSize: "14px",
  fontFamily: "Lato",
  padding: "13px 16px",
}));

export default function CustomizedMenu({
  editTodo,
  id,
  taskName,
  todos,
  setTodos,
  index,
  setIndex,
  setInputVisible,
  inputRef,
}) {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleEdit = () => {
    editTodo(id, taskName);
    setAnchorEl(null);
  };

  const handleDelete = () => {
    const deleteTodo = () => {
      setTodos((currentTodos) => {
        return currentTodos.filter((todo) => todo.id !== id);
      });
    };
    deleteTodo();
    setAnchorEl(null);
  };
  const handleDuplicate = () => {
    const arrayIndex = todos.findIndex((todo) => todo.title === taskName);

    const duplicatedTask = {
      id: ++index,
      title: taskName,
      isEditing: false,
      completed: false,
      searched: true,
    };

    const duplicateTodo = () => {
      setTodos((prevTodos) => {
        return [
          ...prevTodos.slice(0, arrayIndex),
          { ...duplicatedTask },
          ...prevTodos.slice(arrayIndex),
        ];
      });
    };

    setIndex(index + 1);
    duplicateTodo();
    setAnchorEl(null);
  };

  return (
    <div className="relative">
      <FiMoreVertical
        id="demo-customized-button"
        aria-controls={open ? "demo-customized-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        variant="contained"
        disableelevation="true"
        onClick={handleClick}
      ></FiMoreVertical>
      <StyledMenu
        className="absolute"
        id="demo-customized-menu"
        MenuListProps={{
          "aria-labelledby": "demo-customized-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom", // Góra, dół lub środek (top, bottom, center)
          horizontal: "right", // Lewa, prawa lub środek (left, right, center)
        }}
        transformOrigin={{
          vertical: "top", // Punkt początkowy popup'a
          horizontal: "right",
        }}
      >
        <StyledMenuItem onClick={handleEdit} disableRipple>
          <LuPenSquare
            size={"20px"}
            color="#746E78"
            className="inline align-center mb-1 mr-[10px]"
          />
          Edytuj
        </StyledMenuItem>
        <StyledMenuItem onClick={() => handleDuplicate()} disableRipple>
          <LuCopy
            size={"20px"}
            color="#746E78"
            className="inline align-center mb-1 mr-[10px]"
          />
          Duplikuj
        </StyledMenuItem>
        <StyledMenuItem onClick={handleDelete} disableRipple>
          <LuTrash2
            size={"20px"}
            color="#746E78"
            className="inline align-center mb-1 mr-[10px]"
          />
          Usuń
        </StyledMenuItem>
      </StyledMenu>
    </div>
  );
}
