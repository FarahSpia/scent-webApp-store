import Navbar from "./Navbar";
import { SearchBar } from "./SearchBar";


const DownHeader = () => {
  return (
    <section className="w-[1400px] min-h-20 flex items-center justify-between ">
      <Navbar/>
      <SearchBar/>
    </section>
  );
};

export default DownHeader;
