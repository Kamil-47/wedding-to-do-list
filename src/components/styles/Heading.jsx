import React from "react";

const Heading = ({ children }) => {
  return (
    <div className="font-medium font-heading text-heading-black">
      {children}
    </div>
  );
};

export default Heading;
