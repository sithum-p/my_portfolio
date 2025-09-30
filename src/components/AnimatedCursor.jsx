import React, { useEffect } from "react";

const AnimatedCursor = () => {
  useEffect(() => {
    const cursor = document.createElement("div");
    cursor.id = "custom-cursor";
    cursor.style.position = "fixed";
    cursor.style.top = "0";
    cursor.style.left = "0";
    cursor.style.width = "32px";
    cursor.style.height = "32px";
    cursor.style.borderRadius = "50%";
    cursor.style.background = "rgba(130, 69, 236, 0.2)";
    cursor.style.border = "2px solid #8245ec";
    cursor.style.pointerEvents = "none";
    cursor.style.zIndex = "9999";
    cursor.style.transform = "translate(-50%, -50%) scale(1)";
    cursor.style.transition = "transform 0.15s cubic-bezier(.17,.67,.83,.67), background 0.2s";
    document.body.appendChild(cursor);

    const moveCursor = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    const clickCursor = () => {
      cursor.style.transform = "translate(-50%, -50%) scale(0.7)";
      cursor.style.background = "rgba(130, 69, 236, 0.4)";
      setTimeout(() => {
        cursor.style.transform = "translate(-50%, -50%) scale(1)";
        cursor.style.background = "rgba(130, 69, 236, 0.2)";
      }, 150);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", clickCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", clickCursor);
      document.body.removeChild(cursor);
    };
  }, []);

  return null;
};

export default AnimatedCursor;
