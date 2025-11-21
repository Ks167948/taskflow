"use client";

export function Header() {
  return (
    <header className="border-b bg-background px-4 py-3 md:px-6">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Dashboard</h1>
        <div className="flex items-center gap-4">
          {/* Add header actions here (e.g., notifications, user menu) */}
        </div>
      </div>
    </header>
  );
}

