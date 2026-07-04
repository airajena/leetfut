"use client";

import { memo } from "react";




interface MascotProps {
  size?: number;
  className?: string;
  animate?: boolean;
  
  kick?: boolean;
  
  ball?: boolean;
}

function Mascot({ size = 220, className, animate = true }: MascotProps) {
  return (
    <img
      src="/logo.webp"
      alt="LeetFut logo"
      width={size}
      height={size}
      className={`${animate ? "animate-float" : ""} ${className ?? ""}`}
      style={{ width: size, height: size, objectFit: "contain", display: "block" }}
    />
  );
}

export default memo(Mascot);
