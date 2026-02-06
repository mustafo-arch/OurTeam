import React from "react";
import { Link } from "react-router-dom";
import "./Button.css";

const Access = () => {
  return (
    <div>
      <Link to={"/home"}>
        <button className="acsbtn">Kirish!</button>
      </Link>
    </div>
  );
};

export default Access;
