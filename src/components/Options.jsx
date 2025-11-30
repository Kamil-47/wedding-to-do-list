import React, { useState } from "react";

const Options = ({ opened, setOpened }) => {
  const activeClass =
    "flex justify-center items-center h-7 my-auto rounded uppercase bg-white shadow-1 text-body-gray";

  const normalClass =
    "flex justify-center items-center h-7 my-auto rounded text-body-gray-light uppercase hover:bg-[#F5EBED] ";

  return (
    <div className="grid grid-cols-2 gap-1 h-10 mx-auto px-1.5 bg-bgc-gray rounded-md text-xs">
      <button
        onClick={() => {
          if (opened) return;
          setOpened(!opened);
        }}
        className={opened ? activeClass : normalClass}
      >
        wybierz nasze
      </button>
      <button
        onClick={() => {
          if (!opened) return;
          setOpened(!opened);
        }}
        className={opened ? normalClass : activeClass}
      >
        wgraj swoje
      </button>
    </div>
  );
};

export default Options;
