import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@heroui/react";

type CardProps = {
  number: string;
  description: string;
};

function PrestigeCard({ number, description }: CardProps) {
  return (
    <Card className="bg-gradient-to-b from-[#3F9293] to-[#8E4590] max-sm:min-h-[30vw] border inset-shadow-[#FFD9E8] inset-shadow-sm/70">
      <div className="inset-shadow-[#FFD9E8] inset-shadow-sm/70 absolute inset-0 scale-y-[-1]" />
      <CardContent className="h-full flex flex-col xl:py-[30px] md:py-[12px] text-center max-sm:justify-center">
        <CardTitle>
          <span className="2xl:text-[50px] lg:text-[35px] md:text-[28px] sm:text-[20px] text-[20px] text-transparent bg-clip-text bg-gradient-to-r from-[#121212] to-[#4D4D4D] font-black">
            {number}
          </span>
        </CardTitle>
        <CardDescription className="lg:px-[27px]">
          <span className="text-[#121212] lg:leading-[1.4] sm:leading-[0.5] font-bold 2xl:text-[25px] xl:text-[20px] lg:text-[15px] sm:text-[11px] text-[16px]">
            {description}
          </span>
        </CardDescription>
      </CardContent>
    </Card>
  );
}

export default function Prestige() {
  return (
    <section className="lg:px-[148px] sm:px-[84px] px-[20px] lg:min-h-[80vh] pt-[50px] flex flex-col md:gap-[120px] relative gap-[60px]">
      <div className="absolute w-[300px] h-[300px] bg-[#3F9293]/15 rounded-full blur-[100px] top-[10%] -left-[10%] opacity-40" />
      <div className="absolute w-[300px] h-[300px] bg-[#904589]/15 rounded-full blur-[100px] -bottom-[20%] -right-[5%] opacity-60" />
      <div className="flex flex-col items-center justify-center">
        <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#747474] to-[#C4C4C4] text-[18px]">
          Khách hàng đã tin tưởng
        </p>
        <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#747474] to-[#C4C4C4] font-black lg:text-[60px] text-[30px] ">
          Chúng tôi
        </p>
      </div>
      <div className="sm:grid sm:grid-cols-4 sm:gap-1 md:gap-2 xl:gap-4 max-sm:flex max-sm:flex-col gap-3">
        <PrestigeCard
          number="680+"
          description="Khách hàng doanh nghiệp tin tưởng"
        />
        <PrestigeCard number="1500+" description="Chương trình đã triển khai" />
        <PrestigeCard number="860+" description="Nhân sự đồng hành" />
        <PrestigeCard number="1290+" description="Đối tác chiến lược" />
      </div>
    </section>
  );
}
