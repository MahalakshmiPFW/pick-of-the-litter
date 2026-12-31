import { TopBar } from "@/components/TopBar";
import { StoreProvider } from "@/lib/store";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBar />
      <body className="antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </>
  );
}