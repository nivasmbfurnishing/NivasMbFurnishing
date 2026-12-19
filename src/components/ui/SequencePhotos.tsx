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
          sizes={wide ? undefined : "(max-width: 720px) 120vw, 70vw"}
          aria-hidden={i !== index} data-current={i === current} />
      ))}
    </div>
  );
}
