import DownHeader from "./DownHeader"
import TopHeader from "./TopHeader"

const Header = () => {
  return (
    <main className="w-full min-h-[160px] bg-light-background flex justify-center items-center flex-col">
        <TopHeader/>
        <DownHeader/>
    </main>
  )
}

export default Header