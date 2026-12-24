import { useEffect, useRef, useState } from "react";

export function useDecodedSlide(index: number) {
  // Keep the last decoded image behind the incoming one on slower connections.
  const stack = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(index);
  useEffect(() => {
    const photo = stack.current!.querySelectorAll("picture")[index].querySelector("img")!;
    let active = true;
    const display = () => { if (active && photo.naturalWidth) setCurrent(index); };
    const decode = () => photo.decode().then(display, display);
    if (photo.complete) decode();
    else photo.addEventListener("load", decode);
    return () => {
      active = false;
      photo.removeEventListener("load", decode);
    };
  }, [index]);
  return { stack, current };
}
