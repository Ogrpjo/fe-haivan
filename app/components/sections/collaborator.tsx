"use client";

import React from "react";
import { Card, CardContent } from "@heroui/react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

type CollaCardProps = {
  src: string;
  width: number;
};

function CollaCard({ src, width }: CollaCardProps) {
  return (
    <Card className="bg-transparent rounded-none border-t border-r border-black h-full w-full shadow-none hover:bg-white/5 transition-colors duration-300">
      <CardContent className="flex items-center justify-center p-6 transition-all duration-300">
        <Image
          src={src}
          width={width}
          height={60}
          alt="collaborator logo"
          className="object-contain"
        />
      </CardContent>
    </Card>
  );
}

function LeftList() {
  return (
    <div className="flex-2 relative border-r-3 h-[60vh] flex items-center justify-center">
      <div className="absolute h-full border-r-[40px] -right-[8%] blur-xl opacity-13 hidden sm:flex" />
      <div className="absolute w-[400px] h-[400px] bg-[#3F9293]/15 rounded-full blur-[40px] bottom-0 opacity-40" />
      <div className="shadow-[-10px_0_25px_-5px] shadow-white/3 px-[20px] py-[20px]">
        <p className="font-bold lg:text-[20px] xl:text-[30px] max-w-[80%] leading-tight text-white uppercase">
          Được tin tưởng bởi{" "}
          <span className="text-[#8ED6D7]"> Khách hàng </span> &{" "}
          <span className="text-[#8ED6D7]">Đối tác</span> của chúng tôi{" "}
        </p>
        <p className="text-[#9B9B9B] max-lg:text-[12px] mt-2">
          Những doanh nghiệp đã tin tưởng Hải Vân Event
        </p>
      </div>
    </div>
  );
}

function RightList() {
  const collaborators = [
    { src: "/slider/bacha.webp", width: 100 },
    { src: "/slider/vietjet.webp", width: 120 },
    { src: "/slider/ursin.webp", width: 90 },
    { src: "/slider/trobz.webp", width: 100 },
    { src: "/slider/jollibee.webp", width: 100 },
    { src: "/slider/bacha.webp", width: 100 },
    { src: "/slider/vietjet.webp", width: 120 },
    { src: "/slider/ursin.webp", width: 90 },
    { src: "/slider/trobz.webp", width: 100 },
    { src: "/slider/jollibee.webp", width: 100 },
    { src: "/slider/bacha.webp", width: 100 },
    { src: "/slider/vietjet.webp", width: 120 },
    { src: "/slider/ursin.webp", width: 90 },
    { src: "/slider/trobz.webp", width: 100 },
    { src: "/slider/jollibee.webp", width: 100 },
    { src: "/slider/bacha.webp", width: 100 },
    { src: "/slider/vietjet.webp", width: 120 },
    { src: "/slider/ursin.webp", width: 90 },
    { src: "/slider/trobz.webp", width: 100 },
    { src: "/slider/jollibee.webp", width: 100 },
    { src: "/slider/bacha.webp", width: 100 },
    { src: "/slider/vietjet.webp", width: 120 },
    { src: "/slider/ursin.webp", width: 90 },
    { src: "/slider/trobz.webp", width: 100 },
  ];

  const row1 = collaborators.slice(0, 8);
  const row2 = collaborators.slice(8, 16);
  const row3 = collaborators.slice(16, 24);
  const rows = [row1, row2, row3];

  return (
    <div className="flex-5 h-[60vh] w-full overflow-hidden relative">
      <div className="bg-white absolute left-0 h-full border-l-3 sm:hidden" />
      <div className="absolute h-full border-r-[40px] left-0 blur-xl opacity-13 sm:hidden" />
      <div className="border-l border-b border-black h-full w-full flex flex-col">
        {rows.map((rowData, rowIndex) => (
          <div key={rowIndex} className="h-1/3 w-full">
            <Swiper
              modules={[Autoplay]}
              slidesPerView={2}
              breakpoints={{
                640: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
              }}
              spaceBetween={0}
              speed={2000}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
              }}
              loop={true}
              className="h-full w-full"
            >
              {rowData.map((item, idx) => (
                <SwiperSlide key={idx} className="h-full">
                  <CollaCard src={item.src} width={item.width} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ))}
      </div>
      <style jsx global>{`
        .swiper-wrapper {
          transition-timing-function: linear !important;
        }
      `}</style>
    </div>
  );
}

function MainContent() {
  return (
    <div className="flex flex-row max-sm:flex-col lg:pl-[148px] sm:pl-[84px] pl-[20px] h-full w-full">
      <LeftList />
      <RightList />
    </div>
  );
}

export default function Collaborator() {
  return (
    <section className="min-h-[80vh] bg-[#121212] relative z-10 flex items-center overflow-hidden">
      <MainContent />
    </section>
  );
}