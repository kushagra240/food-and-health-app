import Link from "next/link";
import { UserButton, ClerkLoaded, ClerkLoading } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-slate-950 text-white p-6">
      <div className="max-w-2xl text-center space-y-8">
        <h1 className="text-5xl font-black tracking-tight md:text-7xl">
          NutriAI <span className="text-emerald-500">Intelligence</span>
        </h1>
        <p className="text-xl text-slate-400 font-medium leading-relaxed">
          The smart way to log food, analyze macros, and reach your goals with Gemini Vision.
        </p>

        <ClerkLoading>
          <div className="h-12 w-48 bg-slate-800 animate-pulse rounded-full mx-auto" />
        </ClerkLoading>

        <ClerkLoaded>
          <div className="flex gap-4 items-center justify-center">
            <Link 
              href="/dashboard" 
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl transition-all shadow-xl shadow-emerald-900/20"
            >
              Enter Dashboard
            </Link>
            <UserButton afterSignOutUrl="/" />
          </div>
        </ClerkLoaded>

        <div className="pt-12 grid grid-cols-2 gap-4 text-left">
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800">
            <div className="font-bold text-emerald-500 mb-1">AI Vision</div>
            <div className="text-sm text-slate-400">Photo-to-Macros instantly.</div>
          </div>
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800">
            <div className="font-bold text-emerald-500 mb-1">Vertex AI</div>
            <div className="text-sm text-slate-400">Smart 7-Day Meal Plans.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
