import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Utensils, LayoutDashboard, Calendar, Navigation, Settings } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Log Meal", href: "/dashboard/log", icon: Utensils },
    { label: "Meal Plan", href: "/dashboard/meals", icon: Calendar },
    { label: "Explore", href: "/dashboard/restaurants", icon: Navigation },
    { label: "Settings", href: "/dashboard/settings/billing", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col fixed inset-y-0 left-0 z-30 shadow-sm">
        <div className="p-8 pb-12">
            <h1 className="text-2xl font-black text-emerald-600 flex items-center gap-2">
                <Utensils className="w-8 h-8 fill-emerald-600/10" /> NutriAI
            </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href}
              className="flex items-center gap-3 px-4 py-3.5 text-slate-600 font-bold hover:bg-emerald-50 hover:text-emerald-700 rounded-2xl transition-all group"
            >
              <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-6 mt-auto border-t border-slate-50 flex items-center justify-between">
          <UserButton />
          <span className="text-xs font-bold text-slate-300 tracking-widest uppercase">Version 1.0.0</span>
        </div>
      </aside>

      {/* Content area */}
      <main className="flex-1 ml-64 overflow-y-auto min-h-screen relative">
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />
        {children}
      </main>
    </div>
  );
}
