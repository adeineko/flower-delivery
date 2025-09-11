import { Link } from "@heroui/link";
import { Navbar } from "@/components/navbar";
import { SideMenu } from "@/components/sideMenu";
import { Sort } from "@/components/sort";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col h-screen">
      <Navbar />
      <Sort />
      <div className="flex items-stretch">
        <aside className="w-64 shrink-0 pl-2">
          <SideMenu />
        </aside>
        <main className="container mx-auto max-w-7xl px-6 flex-grow">
          {children}
        </main>
      </div>
      <footer className="w-full flex items-center justify-center py-3">
        <Link
          isExternal
          className="flex items-center gap-1 text-current"
          href="https://github.com/adeineko"
          title="Github"
        >
          <span className="text-default-600">Powered by</span>
          <p className="text-primary">FlowerD</p>
        </Link>
      </footer>
    </div>
  );
}
