import React from "react";

const Hero = () => {
  return (
    <div className="relative h-screen overflow-hidden bg-black">
      <video
        src="/video.mp4"
        loop
        muted
        autoPlay
        className="absolute top-0 left-0 w-full h-full object-cover "
      />
      <div className="relative z-10 h-full w-full">
        <div className="absolute top-5 left-5 flex flex-col items-start gap-[0.4]">
          {["about", "workspace", "projects"].map((item, idx) => (
            <h1
              key={idx}
              className="text-xl font-semibold text-white hover:text-white/60 transition-all duration-300 hover:cursor-pointer"
            >
              {item[0].toUpperCase() + item.slice(1)}
            </h1>
          ))}
        </div>
        <h1 className="absolute top-3 right-1 text-9xl font-bold text-white">
          Viko.
        </h1>
      </div>
    </div>
  );
};

export default Hero;
