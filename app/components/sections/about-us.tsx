import { Play } from "@deemlol/next-icons";
import { Button } from "@heroui/react";
import Image from "next/image";



function Statics() {
  return (
    <div className="flex xl:max-w-[75%] md:max-w-[100%] w-full justify-between py-[30px]">
      <span className="flex flex-col">
        <p className="lg:text-[35px] text-[25px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#8ED6D7] to-[#4B7171]">680+</p>
        <p className="text-[#9B9B9B] lg:text-[16px] text-[12px]">Doanh nghiệp</p>
      </span>
      <span className="flex flex-col">
        <p className="lg:text-[35px] text-[25px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#8ED6D7] to-[#4B7171]">1500+</p>
        <p className="text-[#9B9B9B] lg:text-[16px] text-[12px]">Sự kiện</p>
      </span>
      <span className="flex flex-col">
        <p className="lg:text-[35px] text-[25px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#8ED6D7] to-[#4B7171]">10+</p>
        <p className="text-[#9B9B9B] lg:text-[16px] text-[12px]">Năm kinh nghiệm</p>
      </span>
      <span className="flex flex-col">
        <p className="lg:text-[35px] text-[25px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#8ED6D7] to-[#4B7171]">1290+</p>
        <p className="text-[#9B9B9B] lg:text-[16px] text-[12px]">Đối tác chiến lược</p>
      </span>
    </div>
  )
}


export default function AboutUs() {
  return (
    <section className="flex relative z-0 flex-row lg:pl-[148px] w-full sm:pl-[84px] pt-[150px] xl:min-h-[100vh] sm:min-h-[60vh]">
      <div className="absolute w-[300px] h-[300px] bg-[#3F9293]/15 rounded-full blur-[50px] left-[10%] top-[65%] opacity-40"/>
      <div className="absolute w-[300px] h-[300px] bg-[#3F9293]/15 rounded-full blur-[50px] left-[25%] top-[30%] opacity-40"/>
      <div className="sm:flex-1 flex gap-3 flex-col sm:items-start items-center justify-center max-sm:px-[20px]">
        <p className="text-[#9B9B9B] lg:text-[20px] sm:text-[12px] text-center pt-[30px]">Đơn vị tổ chức sự kiện doanh nghiệp hàng đầu</p>
        <h1 className="font-bold 2xl:text-[90px] xl:text-[80px] lg:text-[60px] md:text-[40px] text-[30px] bg-gradient-to-r from-[#8ED6D7] to-[#4B7171] bg-clip-text text-transparent leading-[1.2] max-w-[90%] max-sm:text-center">Kiến tạo sự kiện đỉnh cao</h1>
        <p className="text-[#9B9B9B] lg:text-[20px] sm:text-[12px] max-w-[80%] max-sm:text-justify">
          Với đội ngũ trẻ đầy nhiệt huyết, {" "} <span className="font-bold text-white">Hải Vân Event </span> tự hào là cầu nối gắn
          kết doanh nghiệp qua những kiến tạo giàu cảm xúc. Chúng tôi cam kết
          kiến tạo giá trị qua sự chuyên nghiệp và chất lượng dịch vụ đỉnh cao.
        </p>
        <div className="flex gap-3 pt-6">
            <Button className="rounded-[12px] lg:py-3 py-1 h-auto bg-gradient-to-b from-[#3F9293] to-[#8E4590] border-b">
                <p className="lg:text-[18px] text-[12px]">Nhận tư vấn concept</p>
                <Play />
            </Button>
            <Button className="rounded-[12px] h-auto bg-white/4 border-t shadow-[#CECECE]/14 shadow-1">
                <p className="lg:text-[18px] text-[12px]">Xem hồ sơ năng lực</p>
            </Button>
        </div>
        <Statics />
      </div>
      <div className="sm:flex-1 relative">
        <Image src="/home/hero.webp" alt="hero image" sizes="100vw" className="object-cover" layout="fill" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/1 to-[#121212]/80"/>
        <div className="absolute inset-0 bg-gradient-to-l from-[#121212]/1 to-[#121212]/80"/>
      </div>
      <div className="sm:hidden opacity-20">
        <Image 
          src="/home/hero.webp"
          sizes="100vw" 
          layout="fill"
          className="object-cover"
          alt="hero img"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/1 to-[#121212]/80"/>
        <div className="absolute inset-0 bg-gradient-to-l from-[#121212]/1 to-[#121212]/80"/>
      </div>
    </section>
  );
}
