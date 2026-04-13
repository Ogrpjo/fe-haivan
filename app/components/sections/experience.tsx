import Image from "next/image";

type ExpImageProps = {
  type: string;
  src: string;
};

function ExpImage({ type, src }: ExpImageProps) {
  return (
    <div className="relative rounded-[14px] overflow-hidden w-full h-full">
      <Image
        src={src}
        layout="fill"
        className="object-cover z-0"
        sizes="(max-width: 1024px) 50vw, 25vw"
        alt={type}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
      <p className="absolute z-20 bottom-0 left-0 px-[15px] py-[10px] text-[12px] md:text-[16px] text-white font-medium">
        {type}
      </p>
    </div>
  );
}

function LeftContent() {
  return (
    <div className="flex-1 h-1/2 lg:h-full flex flex-col">
      <div className="flex flex-col gap-[15px] lg:gap-[25px] shrink-0">
        <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#747474] to-[#C4C4C4] text-[14px] md:text-[16px] max-sm:text-center">
          Kinh nghiệm thực chiến
        </p>
        <h1 className="text-[22px] md:text-[30px] xl:text-[40px] 2xl:text-[59px] bg-clip-text text-transparent bg-gradient-to-r from-[#8ED6D7] to-[#4B7171] font-black leading-tight max-sm:text-center">
          Hơn 1500+ sự kiện được tổ chức thành công
        </h1>
        <p className="text-white/70 text-[14px] md:text-[16px] leading-relaxed line-clamp-2 lg:line-clamp-none max-sm:text-justify">
          Từ startup 50 người đến tập đoàn đa quốc gia, chúng tôi đã đồng hành
          và thực hiện thành công hàng nghìn chương trình sự kiện lớn nhỏ trên
          khắp cả nước và quốc tế.
        </p>
      </div>
      <div className="grid grid-cols-2 pt-[20px] lg:pt-[40px] gap-[15px] lg:gap-[30px] flex-1 min-h-0">
        <ExpImage src="/home/experience-1.webp" type="Gala Dinner 2024" />
        <ExpImage src="/home/experience-2.webp" type="Team building Q1" />
        <ExpImage src="/home/experience-3.webp" type="Conference APAC" />
        <ExpImage src="/home/experience-4.webp" type="Year End Party" />
      </div>
    </div>
  );
}

function RightContent() {
  return (
    <div className="flex-1 h-1/2 lg:h-full relative rounded-[16px] overflow-hidden">
      <Image
        src="/home/experience-hero.webp"
        alt="experience hero"
        sizes="(max-width: 1024px) 100vw, 50vw"
        layout="fill"
        className="object-cover"
      />
    </div>
  );
}

export default function Experience() {
  return (
    <section className="h-[120vh] lg:h-[80vh] py-[60px] lg:py-[100px] flex flex-col lg:flex-row xl:gap-[80px] sm:gap-[40px] gap-10 lg:px-[148px] sm:px-[84px] px-[20px]">
      <LeftContent />
      <RightContent />
    </section>
  );
}
