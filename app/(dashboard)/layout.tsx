import { Sidebar } from '@/components/sidebar';
import { Header } from '@/components/header';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-muted/40">
      {/* This Sidebar component is fixed and persistent */}
      <Sidebar />
      <div className="flex-1 flex flex-col">
        {/* This Header component is at the top of the main content area */}
        <Header />
        {/* The 'children' prop will be the active page (e.g., dashboard/page.tsx) */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

