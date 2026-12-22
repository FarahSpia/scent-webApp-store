import DownHeader from "./DownHeader";
import TopHeader from "./TopHeader";

const Header = () => {
  return (
    <header dir="rtl" className="w-full bg-light-background">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <TopHeader />
        <DownHeader />
      </div>
    </header>
  );
};

export default Header;