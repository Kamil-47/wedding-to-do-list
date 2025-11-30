import React, { useState, useEffect } from "react";
import { IoArrowUpOutline } from "react-icons/io5";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    isVisible && (
      <a className="fixed bottom-[4%] right-[3%] z-50" href="#">
        <button className="bg-black/70 rounded-full py-3.5 px-3.5">
          <IoArrowUpOutline size={"24px"} color="white" />
        </button>
      </a>
    )
  );
};

export default ScrollToTop;
