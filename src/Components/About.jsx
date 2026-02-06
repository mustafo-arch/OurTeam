import { useEffect, useRef } from "react";
import img1 from "../assets/Emblema.png";
import "./index.css";

const About = () => {
  const btnRef = useRef(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    btn.innerHTML = "";

    const spans = [];
    for (let i = 0; i < 120; i++) {
      const span = document.createElement("span");
      span.style.left = `${i * 2}px`;
      const randomDelay = Math.random() * 1;
      span.style.transitionDelay = `${randomDelay}s`;
      spans.push(span);
      btn.appendChild(span);
    }
  }, []);
  return (
    <div className="h-[90vh] mt-50">
      <h1 className="text-5xl text-center font-semibold font-serif mt-30 text-indigo-100">
        About <span className="text-blue-800">Our</span> Team
      </h1>

      <div className="flex w-[80%] m-auto mt-20 justify-around">
        <div className="w-[30%] relative">
          <img src={img1} className="img absolute border-2 border-blue-700 z-10 border-t-0 rounded-full" alt="" />
          <div className="absolute top-[30%] left-[10%] rounded-full w-[70%] h-[80%] shadow-[0px_0px_200px_#227fcb]"></div>
        </div>
        <div className="w-[40%] mt-20">
          <p className="w-[] text-white text-[18px]">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente
            et in ratione, porro dolores tenetur qui excepturi reprehenderit
            vero, vel pariatur temporibus at nam. Dolorum maxime non at incidunt
            eligendi. Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Doloribus eos ipsa nulla consectetur, consequuntur odit vel.
          </p>
          <br />
          <p className="text-white">
            Lorem ipsum dolor sit amet consectetur Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Enim sunt dolor distinctio! Neque,
            nihil aperiam?, adipisicing elit. Incidunt enim odit sed accusamus
            facere rerum.
          </p>
          <div className="">
            <a href="#" ref={btnRef} className="btn"></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
