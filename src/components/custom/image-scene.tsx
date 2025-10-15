"use client";

import React from "react";
import { motion } from "motion/react";

const images = [
  { name: "Smash Repair House", url: "/1.jpg", user: "Matt Elkan" },
  { name: "Paddington St. Terrace", url: "/2.jpg", user: "Trias" },
  { name: "Draped House", url: "/4.jpg", user: "Trias" },
];

const ImageScene = () => {
  return (
    <div className="flex gap-6 h-screen p-4">
      {images.map((image, index) => (
        <ImageContainer key={index} image={image} />
      ))}
    </div>
  );
};

export default ImageScene;

const ImageContainer = ({ image }: { image: any }) => {
  return (
    <div className="flex-1 flex flex-col">
      <motion.div className="relative flex-1 overflow-hidden rounded-lg hover:cursor-pointer">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.8 }}
          src={image.url}
          alt={image.name}
          className="w-full h-full object-cover"
        />
      </motion.div>
      <div className="text-black mt-2">
        <h2 className="font-semibold text-2xl">{image.name}</h2>
        <p className="text-lg text-black/60 font-semibold">{image.user}</p>
      </div>
    </div>
  );
};
