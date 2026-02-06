import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay, Mousewheel } from "swiper/modules";

const slidesData = [
  { title: "Sardoo", desc: "" },
  { title: "Azic", desc: "" },
  { title: "ChatGPT", desc: "" },
  { title: "Mustafo", desc: "" },
];

import img1 from "../assets/Mustafo.jpg";
import img2 from "../assets/Sardoo.png";
import img3 from "../assets/Azic.png";
import img4 from "../assets/Chat.png";

const images = [img1, img2, img3, img4];

export default function Carusel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const radius = 120;
  const autoplayDelay = 3000;

  return (
    <div className="flex flex-col absolute right-100 top-50 items-center gap-8 p-6">
      <Swiper
        direction="vertical"
        modules={[Navigation, Autoplay, Mousewheel]}
        mousewheel={{
          forceToAxis: false,
          sensitivity: 3,
          releaseOnEdges: false,
        }}
        speed={200}
        autoplay={{
          delay: autoplayDelay,
          disableOnInteraction: false,
          reverseDirection: true,
        }}
        loop
        slidesPerView={3}
        spaceBetween={10}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        style={{ height: "150px", width: "160px", cursor: 'pointer' }}
      >
        {slidesData.map((slide, index) => {
          let scale = 0.8;
          let opacity = 0.5;

          if (index === activeIndex % slidesData.length) {
            scale = 0.8;
            opacity = 0.5;
          } else if (index === (activeIndex + 1) % slidesData.length) {
            scale = 0.85;
            opacity = 0.7;
          } else {
            scale = 1;
            opacity = 1;
          }

          return (
            <SwiperSlide
              key={index}
              style={{
                textAlign: "center",
                background: "#227fcb",
                borderRadius: "8px",
                padding: "10px_18px",
                transform: `scale(${scale})`,
                opacity,
                transition: "opacity 0.5s, transform 0.5s",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                color: '#f5f5f5',
                fontWeight: '600',
                fontSize: '20px',
                cursor: 'pointer'
              }}
            >
              <h2>{slide.title}</h2>
              {slide.desc && <p>{slide.desc}</p>}
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className="relative w-full h-96 flex justify-center items-center">
        {images.map((img, index) => {
          const targetAngle = (activeIndex * 90) % 360;
          const theta = (360 / images.length) * index - targetAngle;
          const normalizedTheta = ((theta % 360) + 360) % 360;
          const isTop = normalizedTheta >= 260 && normalizedTheta <= 280;
          const scale = isTop ? 1 : 0.7;
          const opacity = isTop ? 1 : 0.6;
          const zIndex = isTop ? 50 : 20;

          const rad = (normalizedTheta * Math.PI) / 180;
          const x = radius * Math.cos(rad);
          const y = radius * Math.sin(rad);

          return (
            <img
              key={index}
              src={img}
              alt={`carousel-${index}`}
              style={{
                position: "absolute",
                width: "130px",
                height: "130px",
                borderRadius: "50%",
                transform: `translate(${x}px, ${y}px) scale(${scale})`,
                transition: "all 0.8s ease-in-out",
                zIndex,
                opacity,
                boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
