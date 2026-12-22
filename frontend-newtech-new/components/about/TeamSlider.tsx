"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import type { Swiper as Slider } from "swiper";
import "swiper/css";

const photos = [
  ["04/20240301_131206-Medium.jpg", "NewTech Steels team at the exhibition booth"],
  ["05/2.jpg", "Team members beside a corrugated storage tank"],
  ["04/20240301_160042-Medium.jpg", "Visitors at the NewTech Steels exhibition stand"],
  ["05/1.jpg", "NewTech Steels representatives and guests at the booth"],
  ["04/20240228_153249-Medium.jpg", "Team demonstrating a steel tank to visitors"],
];

export default function TeamSlider() {
  const slider = useRef<Slider | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const button = "grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-blue-600";

  return (
    <div role="region" aria-label="Team photos" className="relative min-w-0 overflow-hidden bg-[#071d36]">
      <div className="relative aspect-[4/3] lg:absolute lg:inset-0 lg:bottom-14 lg:aspect-auto">
        <Swiper
          className="h-full w-full"
          modules={[A11y, Autoplay]}
          loop
          speed={600}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          onSwiper={(instance) => {
            slider.current = instance;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              instance.autoplay.stop();
              setPaused(true);
            }
          }}
          onSlideChange={(instance) => setActive(instance.realIndex)}
        >
          {photos.map(([file, alt]) => (
            <SwiperSlide key={file}>
              <Image
                src={`/wp-content/uploads/2024/${file}`}
                alt={alt}
                fill
                sizes="(min-width: 1344px) 724px, (min-width: 1024px) 56vw, 100vw"
                className="object-contain"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="flex h-14 items-center justify-between px-3 lg:absolute lg:inset-x-0 lg:bottom-0">
        <button type="button" className={button} aria-label="Previous team photo" onClick={() => slider.current?.slidePrev()}>
          <ChevronLeft size={20} />
        </button>
        <div className="flex">
          {photos.map(([file], index) => (
            <button
              key={file}
              type="button"
              className="grid h-10 w-6 place-items-center"
              aria-label={`Show team photo ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => slider.current?.slideToLoop(index)}
            >
              <span className={`h-2 rounded-full ${active === index ? "w-5 bg-blue-400" : "w-2 bg-white/60"}`} />
            </button>
          ))}
        </div>
        <button type="button" className={button} aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          onClick={() => {
            if (paused) slider.current?.autoplay.start();
            else slider.current?.autoplay.stop();
            setPaused(!paused);
          }}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
        <button type="button" className={button} aria-label="Next team photo" onClick={() => slider.current?.slideNext()}>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
