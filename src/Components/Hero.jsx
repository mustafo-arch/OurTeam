import React from "react";
import Carusel from "./Carusel";

const Hero = () => {
  return (
    <div className="mt-15 h-[] flex">
      <div className="grid gap-30 w-[80%] m-auto">
        <div className="mt-35">
        <h1 className="text-indigo-200 font-semibold text-6xl ">
          <span className="text-indigo-700 font-serif">Bizning</span> <br /> kuchli va ahil{" "}
          <br /> <span className="text-indigo-700">jamoamiz</span>
        </h1>
        <p className="text-xl w-[40%] mt-10 font-light text-indigo-100 leading-6">Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo ipsam aut odit deleniti doloremque esse similique dolorem voluptatum vero molestias!</p>
        </div>

        <div className="container">
          <a className="button" href="#" style={{ "--color": "#6aff00" }}>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            Hello
          </a>

          <a className="button" href="#" style={{ "--color": "#227fcb" }}>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            Salom
          </a>
        </div>

      </div>

      <div>
        <Carusel/>
      </div>
    </div>
  );
};

export default Hero;
