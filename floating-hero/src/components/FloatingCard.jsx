import React from "react";

const FloatingCard = ({
  icon,
  label,
  rotation = "0deg",
  className = "",
  bg = "",
  textColor = "text-white",
  children,
  width = "w-80",
  px="px-8",
  py="py-6"
}) => {
  return (
    <div
      style={{ transform: `rotate(${rotation})` }}
      className={`absolute flex items-center gap-3 rounded-full shadow-xl ${bg} ${px} ${py} ${textColor} ${className} ${width}`}
    >
      {children ? (
        children
      ) : (
        <>
          <span className="text-xl">{icon}</span>
          <span className="font-semibold text-lg">{label}</span>
        </>
      )}
    </div>
  );
};

export default FloatingCard;