import React from "react";

const Footer = () => {
  return (
    <div className="h-[105vh] bg-[#171717]">
      <div className="flex flex-row justify-between items-start relative mb-[10%]">
        {/* left side email */}
        <div className="flex flex-col gap-y-10 ml-4 items-start font-semibold tracking-tight">
          <h1 className="text-2xl text-white">
            Join our mailing list to stay up-to-date.
          </h1>
          <input
            type="text"
            placeholder="Email Address"
            className="border-b-1 border-white/70 w-[20vw] h-10 pb-5 focus:outline-hidden focus:border-b-white placeholder:text-3xl placeholder:text-white/50"
          />
          <button className="text-2xl text-white hover:cursor-pointer transition-all duration-300 hover:text-amber-600">
            Submit
          </button>
        </div>
        {/* right side */}
        <h1 className="absolute top-5 right-5 text-7xl text-white font-semibold">
          Viko.
        </h1>
      </div>
      {/* Links */}
      <div className="flex flex-row items-center justify-between text-white font-semibold tracking-tight mx-5">
        <p>Architectural Renovations & Carpentry PTY LTD</p>
        <p>Instagram</p>
        <div className="flex flex-col items-start justify-center -translate-y-2">
          <a>info@arcprojects.build</a>
          <p>175A Pitt St. Redfern, NSW 2016</p>
        </div>
        <p>Designed For Good</p>
      </div>
      <div className="grid grid-cols-12">
        <div className="grid grid-cols-12 gap-2 bg-white">
          <div className="bg-white" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
