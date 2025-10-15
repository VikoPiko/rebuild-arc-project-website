import React from "react";

const ImageTwo = () => {
  return (
    <div className="relative flex w-full h-screen overflow-hidden px-[5vw] bg-white mb-[200px]">
      {/* Left image */}
      <img
        src="/indoors.jpg"
        alt="Indoors"
        className="w-[45vw] h-[120vh] object-cover"
      />

      {/* Right image block */}
      <div className="absolute right-[5vw] top-[10vh] w-[20vw]">
        <img
          src="/team2.jpg"
          alt="Team"
          className="w-full h-auto object-cover rounded-md"
        />
        <p className="mt-2 text-sm text-gray-800 font-medium">
          Redfern Cottage <span className="text-gray-500">Trias</span>
        </p>
      </div>
    </div>
  );
};

export default ImageTwo;
