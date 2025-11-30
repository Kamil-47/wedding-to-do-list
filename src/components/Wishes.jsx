import React from "react";
import Heading from "../components/styles/Heading";
import { FaRegHeart } from "react-icons/fa6";
import { blueGrey } from "@mui/material/colors";
import { Link } from "react-router-dom";

const Wishes = () => {
  return (
    <section className="mx-auto mb-16">
      <div className="flex justify-center mb-[60px] max-[760px]:mb-5 max-[760px]:justify-start max-[760px]:ml-[2%] ">
        <Heading>
          <h1 className="text-heading-1 text-heading-black max-[760px]:text-heading-phone ">
            Lista życzeń
          </h1>
        </Heading>
      </div>

      <div className="grid grid-cols-3 max-w-7xl mx-auto max-[760px]:grid-cols-none max-[760px]:grid-rows-3 ">
        <div className="mx-2 mb-5">
          <div className="h-[300px] bg-slate-300"></div>
          {/* <img
          className="h-[300px] object-cover"
          src="../public/images/wedding-invatation.png"
          alt="zaproszenie ślubne"
        /> */}
          <div className="flex justify-between p-[10px] ">
            <div>
              <p className="text-[14px] mb-[6px]">Boho eco wzór</p>
              <div className="flex items-center">
                <p className="text-[12px] text-body-gray-light mr-[6px] ">
                  Cena:
                </p>
                <p className="mr-[6px] text-[12px] text-body-gray-light line-through">
                  3,09 zł
                </p>
                <p className="text-[14px] text-[#F26D89] font-semibold align-bottom ">
                  {" "}
                  2,99 zł
                </p>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex justify-end mb-2 ">
                <FaRegHeart size={"20px"} color={"#DBDADC"} />
              </div>
              <div className="flex items-center">
                <p className="text-[12px] text-body-gray-light">2 wzory</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-2 mb-5">
          <div className="h-[300px] bg-slate-300"></div>
          <div className="flex justify-between p-[10px] ">
            <div>
              <p className="text-[14px] mb-[6px]">Boho eco wzór</p>
              <div className="flex items-center">
                <p className="text-[12px] text-body-gray-light mr-[6px] ">
                  Cena:
                </p>
                <p className="mr-[6px] text-[12px] text-body-gray-light line-through">
                  3,09 zł
                </p>
                <p className="text-[14px] text-[#F26D89] font-semibold align-bottom ">
                  {" "}
                  2,99 zł
                </p>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex justify-end mb-2 ">
                <FaRegHeart size={"20px"} color={"#DBDADC"} />
              </div>
              <div className="flex items-center">
                <p className="text-[12px] text-body-gray-light">2 wzory</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-2">
          <div className="h-[300px] bg-slate-300"></div>
          <div className="flex justify-between p-[10px] ">
            <div>
              <p className="text-[14px] mb-[6px]">Boho eco wzór</p>
              <div className="flex items-center">
                <p className="text-[12px] text-body-gray-light mr-[6px] ">
                  Cena:
                </p>
                <p className="mr-[6px] text-[12px] text-body-gray-light line-through">
                  3,09 zł
                </p>
                <p className="text-[14px] text-[#F26D89] font-semibold align-bottom ">
                  {" "}
                  2,99 zł
                </p>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex justify-end mb-2 ">
                <FaRegHeart size={"20px"} color={"#DBDADC"} />
              </div>
              <div className="flex items-center">
                <p className="text-[12px] text-body-gray-light">2 wzory</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-[400px]:mx-[2%]">
        <Link
          to="/wishes"
          className="flex w-[190px] max-[400px]:w-full mx-auto bg-button-pink rounded-smdrop-shadow-3xl rounded-sm"
        >
          <button className="mx-auto w-[190px] max-[400px]:w-full py-2 px-5 uppercase text-white border-2 border-button-pink hover:bg-white hover:border-button-pink hover:text-[#F26D89] transition rounded-sm">
            pokaż wszystkie
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Wishes;
