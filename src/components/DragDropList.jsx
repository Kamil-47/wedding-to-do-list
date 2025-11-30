import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

const DragDropList = () => {
  const fruits = [
    { id: 1, name: "jabłko" },
    { id: 2, name: "banan" },
    { id: 3, name: "pomarańcza" },
    { id: 4, name: "gruszka" },
    { id: 5, name: "winogrono" },
    { id: 6, name: "cytryna" },
    { id: 7, name: "truskawka" },
    { id: 8, name: "malina" },
    { id: 9, name: "ananas" },
    { id: 10, name: "kiwi" },
  ];

  const handleOnDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(movingFruits);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    updateMovingFruits(items);
  };
  const [movingFruits, updateMovingFruits] = useState(fruits);

  return (
    <div className="h-screen p-10">
      <DragDropContext onDragEnd={handleOnDragEnd}>
        <Droppable droppableId="fruits">
          {(provided) => (
            <ul
              className="p-3 border border-black"
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              {movingFruits.map((fruit, index) => {
                return (
                  <Draggable
                    key={fruit.id}
                    draggableId={`${fruit.id}`}
                    index={index}
                  >
                    {(provided) => (
                      <li
                        className="border-2 border-orange-500 mb-2 pl-2"
                        key={fruit.id}
                        ref={provided.innerRef}
                        {...provided.dragHandleProps}
                        {...provided.draggableProps}
                      >
                        {fruit.name}
                      </li>
                    )}
                  </Draggable>
                );
              })}
              {provided.placeholder}
            </ul>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
};

export default DragDropList;
