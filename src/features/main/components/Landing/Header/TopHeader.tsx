import Image from "next/image";
import Basket from "@/src/assets/icons/Landing/basket.webp";
import Profile from "@/src/assets/icons/Landing/profile.svg";

const TopHeader = () => {
  return (
    <section className="w-[1400px] min-h-20 border-b-1 border-light-border flex items-center justify-between ">
      <h2 className="text-light-gray">فروشگاه رایحه‌های طبیعت</h2>
      <div className="flex items-center justify-center flex-col gap-1">
        <h1 className="text-dark-background text-5xl">نَفَس</h1>
        <p className="text-light-gray text-[12px]">رایحه، به رسم طبیعت</p>
      </div>
      <div className="w-[320px] h-14.5 flex items-center justify-end flex-row">
        <div className="cursor-pointer ml-2">
          <Image
            src={Profile}
            alt="حساب کاربری"
            unoptimized
            width={28}
            height={20}
          />
        </div>
        <div className="bg-light-gray w-0.5 h-8" />
        <div className="cursor-pointer">
          <Image
            src={Basket}
            alt="سبد خرید"
            unoptimized
            width={50}
            height={30}
          />
        </div>
      </div>
    </section>
  );
};

export default TopHeader;
