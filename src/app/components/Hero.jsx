"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
 
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <div className=" ">
      <Carousel className="w-full relative">
        {/* Navigation Buttons */}
        

        <CarouselContent>
          {/* --- Slide 1 --- */}
          <CarouselItem>
            <div
              className="relative min-h-[50vh] lg:min-h-[70vh] bg-cover bg-center flex items-center justify-center text-center"
              style={{
                backgroundImage:
                  'url("https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp")',
              }}
            >
              <div className="absolute inset-0 bg-black/60"></div>
              <div className="relative z-10 text-white max-w-md px-2">
                <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
                <p className="mb-5">
                  Provident cupiditate voluptatem et in. Quaerat fugiat ut
                  assumenda excepturi exercitationem quasi. In deleniti eaque
                  aut repudiandae et a id nisi.
                </p>
                <Button className={"bg-amber-600 px-6 py-2"}>Get Started</Button>
              </div>
            </div>
          </CarouselItem>

          {/* --- Slide 2 --- */}
          <CarouselItem>
            <div
              className="relative min-h-[50vh] lg:min-h-[70vh] bg-cover bg-center flex items-center justify-center text-center"
              style={{
                backgroundImage:
                  'url("https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp")',
              }}
            >
              <div className="absolute inset-0 bg-black/60"></div>
              <div className="relative z-10 text-white max-w-md px-2">
                <h1 className="mb-5 text-5xl font-bold">Welcome again</h1>
                <p className="mb-5">
                  Aliquid voluptas magni accusantium. Ullam eaque fuga
                  perferendis quasi eius dignissimos doloremque dolore.
                </p>
                <Button className={"bg-amber-600 px-6 py-2"}>Get Started</Button>
              </div>
            </div>
          </CarouselItem>

          {/* --- Slide 3 --- */}
          <CarouselItem>
            <div
              className="relative min-h-[50vh] lg:min-h-[70vh] bg-cover bg-center flex items-center justify-center text-center"
              style={{
                backgroundImage:
                  'url("https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp")',
              }}
            >
              <div className="absolute inset-0 bg-black/60"></div>
              <div className="relative z-10 text-white max-w-md px-2">
                <h1 className="mb-5 text-5xl font-bold">Let’s Begin</h1>
                <p className="mb-5">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Officiis doloremque beatae illum necessitatibus.
                </p>
                <Button className={"bg-amber-600 px-6 py-2"}>Get Started</Button>
              </div>
            </div>
          </CarouselItem>
        </CarouselContent>
      </Carousel>
    </div>
  );
}
