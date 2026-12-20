import Header from "@/src/features/main/components/Landing/Header/Header";

export default async function mainLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-light-background">
      <main className="mx-auto w-full max-w-[1540px] flex-1">
        <Header/>
        {children}
        {/*Footer*/}
        </main>
    </div>
  );
}
