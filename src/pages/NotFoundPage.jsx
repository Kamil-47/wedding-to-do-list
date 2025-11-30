import React from "react";
import { Link } from "react-router-dom";
import { LuArrowDown } from "react-icons/lu";
import { FaExclamationTriangle } from "react-icons/fa";

const NotFoundPage = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="flex flex-col items-center">
        <FaExclamationTriangle size={"45px"} color="#F26D89" />
        <div className="mb-8">
          <p className="text-[45px] font-bold max-[400px]:text-[25px] ">
            404 Nie znaleziono
          </p>
          <p className="flex justify-center">Ta strona nie istnieje</p>
        </div>
        <Link
          to="/"
          className="flex w-[160px] max-[400px]:w-full mx-auto bg-button-pink rounded-smdrop-shadow-3xl rounded-sm"
        >
          <button className="w-[160px] max-[400px]:w-full py-2 px-5 uppercase text-white border-2 border-button-pink hover:bg-white hover:border-button-pink hover:text-[#F26D89] transition rounded-sm">
            wróć
          </button>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
