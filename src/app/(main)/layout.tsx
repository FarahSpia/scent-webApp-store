import Header from "@/src/common/components/header";
import MobileNav from "@/src/common/components/mobileNav";

export default async function mainLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-light-background text-light-foreground">
      <Header />
      <main className="mx-auto w-full max-w-[1540px] flex-1 max-md:pb-[140px]">
        {children}
        {/*Footer*/}
      </main>
      <MobileNav />
    </div>
  );
}
