import React from "react";
import QrGenerator from "./QRcode";
import TicTacToe from "./TicTacToe";
const ServiceHero = () => {
  return (
    <div className="pt-30">
      <h1 className="text-5xl text-white text-center">
        Service <span className="text-blue-600 font-light">US</span>
      </h1>
      <p className="text-white opacity-60 text-center mt-5">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt
        mollitia ab voluptates veniam vero iusto, <br /> porro modi alias ex in
        nemo atque possimus nihil? Harum hic a suscipit officiis quibusdam?
      </p>

      <h1 className="text-4xl text-white text-center mt-20 font-light">
        <span className="text-blue-600 font-semibold font-serif">Qr Code</span>{" "}
        Generator
      </h1>
      <QrGenerator />

      
      <TicTacToe />
    </div>
  );
};

export default ServiceHero;
