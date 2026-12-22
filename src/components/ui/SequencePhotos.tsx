"use client";

import Image from "next/image";
import { useDecodedSlide } from "./useDecodedSlide";

export function SequencePhotos({ photos, index, wide = false }: {
  photos: { id: string; alt: string }[];
  index: number;
  wide?: boolean;
}) {
  const { stack, current } = useDecodedSlide(index);
  return (
    <div className="sequence-photos" ref={stack}>
      {photos.map(({ id, alt }, i) => (
        <Image key={id} fill src={"/images/" + id + ".webp"} alt={alt}
          unoptimized={wide}
          sizes={wide ? undefined : "auto, (max-width: 720px) 88vw, (max-width: 1700px) 46vw, 790px"}
          aria-hidden={i !== index} data-current={i === current} />
      ))}
    </div>
  );
}
