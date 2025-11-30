import React from "react";
import Heading from "./styles/Heading";
import { Link } from "react-router-dom";

const Advices = () => {
  return (
    <section className="mb-16">
      <div className="flex justify-center mb-[60px] max-[660px]:mb-5 max-[660px]:justify-start max-[660px]:mx-[2%]">
        <Heading>
          <h1 className="text-heading-1 max-[660px]:text-heading-phone ">
            Nasze ślubne porady
          </h1>
        </Heading>
      </div>

      <div className="grid grid-cols-4 max-w-7xl mb-10 mx-auto max-[1100px]:max-w-[800px] max-[1100px]:grid-cols-2 max-[1100px]:grid-rows-2 max-[1100px]:mb-5 max-[660px]:grid-cols-none">
        <div className="h-[355px] max-w-[300px] mx-3 max-[1100px]:mx-auto">
          <div className="h-[240px] bg-slate-300 mb-[14px]"></div>
          <div>
            <div className="mb-[14px]">
              <Heading>
                <h2 className="text-[20px]">Zaplanuj swój ślub</h2>
              </Heading>
            </div>
            <div>
              <p className="text-[12px] text-body-gray-light ">
                Wedding Planner - czy warto go zatrudnić i czym właściwie się
                zajmuje?
              </p>
            </div>
          </div>
        </div>
        <div className="h-[355px] max-w-[300px] mx-3 max-[1100px]:mx-auto">
          <div className="h-[240px] bg-slate-300 mb-[14px]"></div>
          <div>
            <div className="mb-[14px]">
              <Heading>
                <h2 className="text-[20px]">Zaplanuj swój ślub</h2>
              </Heading>
            </div>
            <div>
              <p className="text-[12px] text-body-gray-light ">
                Wedding Planner - czy warto go zatrudnić i czym właściwie się
                zajmuje?
              </p>
            </div>
          </div>
        </div>
        <div className="h-[355px] max-w-[300px] mx-3 max-[1100px]:mx-auto">
          <div className="h-[240px] bg-slate-300 mb-[14px]"></div>
          <div>
            <div className="mb-[14px]">
              <Heading>
                <h2 className="text-[20px]">Zaplanuj swój ślub</h2>
              </Heading>
            </div>
            <div>
              <p className="text-[12px] text-body-gray-light ">
                Wedding Planner - czy warto go zatrudnić i czym właściwie się
                zajmuje?
              </p>
            </div>
          </div>
        </div>
        <div className="h-[355px] max-w-[300px] mx-3 max-[1100px]:mx-auto">
          <div className="h-[240px] bg-slate-300 mb-[14px]"></div>
          <div>
            <div className="mb-[14px]">
              <Heading>
                <h2 className="text-[20px]">Zaplanuj swój ślub</h2>
              </Heading>
            </div>
            <div>
              <p className="text-[12px] text-body-gray-light ">
                Wedding Planner - czy warto go zatrudnić i czym właściwie się
                zajmuje?
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-[400px]:mx-[2%]">
        <Link
          to="/advice"
          className="flex w-[190px] max-[400px]:w-full mx-auto bg-button-pink rounded-smdrop-shadow-3xl rounded-sm"
        >
          <button className="w-[190px] mx-auto max-[400px]:w-full py-2 px-5 uppercase text-white border-2 border-button-pink hover:bg-white hover:border-button-pink hover:text-[#F26D89] transition rounded-sm">
            pokaż wszystkie
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Advices;
