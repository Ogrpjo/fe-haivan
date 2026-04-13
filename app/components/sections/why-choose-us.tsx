"use client";

import { Button } from "@heroui/react";
import Image from "next/image";
import { Check, Play } from "@deemlol/next-icons";

function LeftContent() {
  return (
    <div className="flex-1 relative min-h-[350px] sm:min-h-0 bg-gray-300 rounded-[20px] overflow-hidden order-2 sm:order-1">
      <Image
        src="/home/whychooseus.webp"
        sizes="(max-width: 768px) 100vw, 50vw"
        fill
        className="object-cover"
        alt="why choose us image"
      />
      <div className="absolute inset-0 z-10 inset-shadow-sm inset-shadow-white/50 pointer-events-none"></div>
      <div className="absolute inset-0 z-10 inset-shadow-sm inset-shadow-white/50 pointer-events-none scale-y-[-1]"></div>
    </div>
  );
}

type CheckBoxProps = {
  title: string;
};

function CheckBox({ title }: CheckBoxProps) {
  return (
    <div className="flex items-center gap-3 w-fit">
      <div className="rounded-full bg-gradient-to-b from-[#3F9293] to-[#8E4590] flex-shrink-0 px-1 py-1">
        <Check size={20} />
      </div>
      <p className="xl:text-[14px] sm:text-[12px] text-white text-left">
        {title}
      </p>
    </div>
  );
}

function RightContent() {
  return (
    <div className="flex-1 flex flex-col xl:gap-[40px] md:gap-[20px] gap-6 max-sm:text-center max-sm:items-center order-1 sm:order-2">
      <div className="flex flex-col gap-2">
        <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#747474] to-[#C4C4C4] text-[18px] sm:text-[12px] md:text-[16px]">
          Tại sao chọn chúng tôi
        </p>
        <h1 className="2xl:text-[59px] md:text-[30px] xl:text-[40px] sm:text-[20px] text-[30px] bg-clip-text text-transparent bg-gradient-to-r from-[#8ED6D7] to-[#4B7171] font-black leading-tight">
          Chuyên nghiệp từ khâu lên kế hoạch đến thực thi
        </h1>
      </div>

      <p className="text-white/70 xl:text-[18px] sm:text-[12px] md:text-[16px] leading-relaxed">
        Chúng tôi không chỉ tổ chức sự kiện — chúng tôi kiến tạo những trải
        nghiệm đáng nhớ. Mỗi chi tiết đều được chăm chút tỉ mỉ, từ concept sáng
        tạo, thiết kế không gian cho đến quản lý hiện trường chuyên nghiệp.
      </p>

      <div className="flex flex-col xl:gap-[20px] lg:gap-[10px] gap-[10px] w-full items-center sm:items-start">
        <div className="flex flex-col gap-[10px] items-start w-fit">
          <CheckBox title="Đội ngũ 860+ nhân sự giàu kinh nghiệm" />
          <CheckBox title="Quy trình chuẩn ISO, minh bạch và hiệu quả" />
          <CheckBox title="Cam kết 100% hài lòng hoặc hoàn tiền" />
          <CheckBox title="Hỗ trợ 24/7 trong suốt quá trình tổ chức" />
        </div>
      </div>

      <Button className="rounded-[12px] lg:py-3 py-1 inset-shadow-sm/100 inset-shadow-white h-auto bg-gradient-to-b from-[#3F9293] to-[#8E4590] text-white group w-fit">
        <span className="lg:text-[18px] text-[14px] font-bold">
          Tư vấn miễn phí
        </span>
        <Play />
      </Button>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="xl:min-h-[70vh] py-16 px-[20px] sm:px-[84px] lg:px-[148px] flex flex-col sm:flex-row xl:gap-[80px] sm:gap-[40px] gap-10">
      <LeftContent />
      <RightContent />
    </section>
  );
}
