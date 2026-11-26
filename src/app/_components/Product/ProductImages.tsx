"use client";
import { useState } from "react";
import Image from "next/image";

export default function ProductImages({ images, title }: { images: string[]; title: string }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="rounded-lg border border-[#E5E7EB] bg-white p-3">
      <Image
        src={images[selected]}
        alt={title}
        width={500}
        height={600}
        className="h-[420px] w-full object-contain"
        priority
      />

      <div className="mt-3 flex gap-2 overflow-x-auto">
        {images.map((img, index) => (
          <button
            key={img}
            onClick={() => setSelected(index)}
            className={`shrink-0 rounded border-2 p-1 ${
              selected === index ? "border-[#16A34A]" : "border-transparent"
            }`}
          >
            <Image src={img} alt={title} width={60} height={60} className="h-[60px] w-[60px] object-contain" />
          </button>
        ))}
      </div>
    </div>
  );
}
