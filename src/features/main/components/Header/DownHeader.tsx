import Navbar from "./Navbar";
import { SearchBar } from "./SearchBar";

const DownHeader = () => {
  return (
    <div className="flex flex-col gap-3 py-3 md:min-h-20 md:flex-row md:items-center md:justify-between md:gap-6">
      <Navbar />
      <div className="min-w-0 md:w-72 lg:w-[22.5rem]">
        <SearchBar />
      </div>
    </div>
  );
};

export default DownHeader;
