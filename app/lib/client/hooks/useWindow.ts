"use client";

import { useEffect, useState } from "react";

const WIDTH_THRESHOLD = 600;
const HEIGHT_THRESHOLD = 820;

export default function useWindow() {
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);

  const [isWidthSufficient, setIsWidthSufficient] = useState<boolean>(true);
  const [isHeightSufficient, setIsHeightSufficient] = useState<boolean>(true);

  useEffect(() => {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
    window.addEventListener("resize", () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    });
  }, []);

  useEffect(() => {
    if (width < WIDTH_THRESHOLD) {
      setIsWidthSufficient(false);
    } else {
      setIsWidthSufficient(true);
    }

    if (height < HEIGHT_THRESHOLD) {
      setIsHeightSufficient(false);
    } else {
      setIsHeightSufficient(true);
    }
  }, [width, height]);

  return { isWidthSufficient, isHeightSufficient };
}
