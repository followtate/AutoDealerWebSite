import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ImageGallery({ images, alt = "" }) {
  const [current, setCurrent] = useState(0);
  if (!images || images.length === 0) {
    return (
      <img
        src="/images/placeholder-car.jpg"
        alt={alt}
        className="w-full h-full object-cover rounded"
      />
    );
  }

  const goTo = (dir) => {
    setCurrent((prev) =>
      dir === "next"
        ? (prev + 1) % images.length
        : (prev - 1 + images.length) % images.length,
    );
  };

  const imgUrl = images[current]?.image_url || images[current];

  return (
    <div className="relative group overflow-hidden rounded">
      <img
        src={imgUrl}
        alt={`${alt} ${current + 1}`}
        className="w-full h-48 sm:h-64 object-cover transition-transform"
      />
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.preventDefault();
              goTo("prev");
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              goTo("next");
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, i) => (
              <span
                key={i}
                className={`block w-2 h-2 rounded-full ${i === current ? "bg-white" : "bg-white/50"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
