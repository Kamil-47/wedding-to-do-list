import React from "react";

export function toggleComplete(index, completed) {
  setTodos((currentTodos) => {
    return currentTodos.map((todo) => {
      if (todo.id === index) {
        return { ...todo, completed };
      }
      return todo;
    });
  });
}

export function editTodo(index, title) {
  setValue(title);
  setId(index);

  setTodos(
    todos.map((task) =>
      index === task.id ? { ...task, isEditing: true } : task
    )
  );
}

export function handleBlur() {
  setTodos(
    todos.map((task) =>
      task.id === id ? { ...task, title: value, isEditing: false } : task
    )
  );
}

export function generateUniqueId() {
  return "id-" + Math.random().toString(36).substr(2, 9);
}
