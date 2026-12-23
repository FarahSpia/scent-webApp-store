import Image from "next/image";
import Basket from "@/src/assets/icons/Landing/basket.webp";
import Profile from "@/src/assets/icons/Landing/profile.svg";

const TopHeader = () => {
  return (
    <div className="grid min-h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-light-border py-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
      <p className="hidden text-sm text-light-gray md:block">فروشگاه رایحه‌های طبیعت</p>
      <div className="flex min-w-0 flex-col items-start gap-1 md:items-center">
        <p className="text-3xl text-dark-background md:text-5xl">نَفَس</p>
        <p className="text-xs text-light-gray">رایحه، به رسم طبیعت</p>
      </div>
      <div className="flex items-center gap-2 justify-self-end">
        <div>
          <Image
            src={Profile}
            alt="حساب کاربری"
            unoptimized
            width={28}
            height={20}
          />
        </div>
        <div aria-hidden="true" className="h-6 w-px bg-light-gray sm:h-8" />
        <div>
          <Image
            src={Basket}
            alt="سبد خرید"
            unoptimized
            width={50}
            height={30}
          />
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
