import Header from "@/src/common/components/header";
import MobileNav from "@/src/common/components/mobileNav";
import Footer from "@/src/features/main/components/Footer/Footer";

import SoftScroll from "@/src/common/lib/provider/lenisSoftScroll";

export default async function mainLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-page text-ink">
      <Header />
      <main className="mx-auto w-full max-w-[1540px] flex-1 max-md:pb-[140px]">
        <SoftScroll>
        {children}
        </SoftScroll>
      </main>
       <Footer />
      <MobileNav />
    </div>
  );
}
