import Image from "next/image";

type CaseStudyProps = {
  name: string;
};

function CaseStudy({ name }: CaseStudyProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-[10px] px-2 py-2">
      <p className="text-center lg:text-[14px] text-[12px]">{name}</p>
    </div>
  );
}

function LeftContent() {
  return (
    <div className="flex-1 flex flex-col max-md:justify-center max-md:items-center gap-10">
      <div className="flex flex-col gap-[15px] lg:gap-[25px] shrink-0">
        <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#4B7171] to-[#8ED6D7] text-[14px] md:text-[16px] max-sm:text-center">
          Dự án đã thực hiện
        </p>
        <h1 className="text-[22px] md:text-[30px] xl:text-[40px] 2xl:text-[59px] bg-clip-text text-transparent bg-gradient-to-r from-[#4B7171] to-[#8ED6D7] font-black leading-tight max-sm:text-center">
          Case Study nổi bật
        </h1>
      </div>
      <div className="md:grid xl:grid-cols-4 md:grid-cols-2 max-md:flex max-md:flex-row gap-[10px]">
        <CaseStudy name="Gala dinner" />
        <CaseStudy name="Team Building" />
        <CaseStudy name="Conference" />
        <CaseStudy name="Year End Party" />
      </div>
      <div className="relative h-full w-full rounded-[16px] overflow-hidden">
        <Image
          src="/home/whychooseus.webp"
          sizes="100vw"
          layout="fill"
          className="object-cover"
          alt="Project image"
        />
      </div>
    </div>
  );
}

function RightContent() {
  return (
    <div className="flex-1 flex flex-col gap-10 items-center justify-center">
      <div className="flex flex-col gap-10">
        <h1 className="text-[40px] font-bold">Lễ Kỷ Niệm 10 Năm Thành Lập — Tập Đoàn Bất Động Sản ABC</h1>
        <p className="lg:text-[18px] text-[12px] text-white/70">
          Tổ chức thành công sự kiện gala dinner hoành tráng cho 1,200 khách
          hàng doanh nghiệp tại khách sạn 5 sao. Chương trình kết hợp nghệ thuật
          biểu diễn, trao giải và tiệc buffet cao cấp.
        </p>
      </div>
      <div>

      </div>
    </div>
  );
}

type ImageBottomProps = {
  src: string;
};

function ImageBottom({ src }: ImageBottomProps) {
  return <div></div>;
}

function SliderBottom() {
  return <div>SliderBottom</div>;
}

export default function CompletedProject() {
  return (
    <section className="h-[110vh] py-[60px] lg:py-[100px] flex flex-col  lg:px-[148px] sm:px-[84px] px-[20px]">
      <div className="flex max-md:flex-col max-h-[80vh] h-full xl:gap-[80px] sm:gap-[40px] gap-10">
        <LeftContent />
        <RightContent />
      </div>
      <SliderBottom />
    </section>
  );
}
