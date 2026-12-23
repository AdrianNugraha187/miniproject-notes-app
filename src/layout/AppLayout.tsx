import { Outlet } from "@tanstack/react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-ink dark:bg-bg-dark dark:text-ink-dark">
      <header className="sticky top-0 z-20 border-b border-line bg-surface dark:border-line-dark dark:bg-surface-dark">
        <Navbar />
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-6 sm:py-8">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-bg dark:border-line-dark dark:bg-bg-dark">
        <Footer />
      </footer>
    </div>
  );
}
