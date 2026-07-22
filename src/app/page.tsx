import Link from "next/link";
import { UserButton, ClerkLoaded, ClerkLoading } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

export default async function Home() {
  const { userId } = await auth();

  return (
    <div className="bg-[#F6F7F6] text-[#1D1E1C] font-sans overflow-x-hidden selection:bg-emerald-200">
      
      {/* Navigation - Fixed to top for smooth scrolling UX */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F6F7F6]/80 backdrop-blur-md border-b border-black/5">
        <div className="flex justify-between items-center p-6 max-w-[1400px] mx-auto w-full">
          <div className="text-2xl font-black tracking-tighter text-[#1D1E1C]">
            NutriAI.
          </div>
          <div className="flex gap-4 items-center">
            <ClerkLoading>
              <div className="h-10 w-24 bg-slate-200 animate-pulse rounded-full" />
            </ClerkLoading>
            <ClerkLoaded>
              {userId ? (
                <div className="flex gap-6 items-center">
                  <Link href="/dashboard" className="font-semibold text-sm hover:text-emerald-700 transition-colors">Dashboard</Link>
                  <UserButton afterSignOutUrl="/" />
                </div>
              ) : (
                <div className="flex gap-4 items-center">
                  <Link href="/sign-up" className="font-semibold text-sm hover:text-emerald-700 transition-colors hidden md:block">Sign Up</Link>
                  <Link href="/sign-in" className="px-6 py-2 rounded-full border border-black/10 text-sm font-semibold hover:bg-white transition-all shadow-sm">
                    Login
                  </Link>
                </div>
              )}
            </ClerkLoaded>
          </div>
        </div>
      </nav>

      {/* PAGE 1: Hero Section */}
      <main className="max-w-[1400px] mx-auto px-6 md:px-10 pt-32 pb-16 min-h-[90vh] flex items-center relative">
        <div className="flex flex-col lg:flex-row items-center justify-between relative w-full">
          <div className="w-full lg:w-[45%] z-10 pt-10 lg:pt-0">
            <h1 className="text-5xl md:text-7xl lg:text-[80px] font-bold leading-[1.05] tracking-tight mb-8 text-[#1D1E1C]">
              A smarter way <br/> to eat healthy
            </h1>
            <p className="text-lg md:text-xl text-[#4A4B49] leading-relaxed mb-10 font-medium max-w-md">
              A welcoming app where your food photos turn into balanced nutritional insights, helping you nourish your body, boost energy, and enjoy mindful eating every single day.
            </p>
            
            {userId ? (
              <Link 
                href="/dashboard" 
                className="inline-block px-8 py-4 bg-[#232422] hover:bg-black text-white font-medium rounded-full text-lg transition-all"
              >
                Enter Dashboard
              </Link>
            ) : (
              <Link 
                href="/sign-up" 
                className="inline-block px-8 py-4 bg-[#232422] hover:bg-black text-white font-medium rounded-full text-lg transition-all"
              >
                Explore the features
              </Link>
            )}
          </div>
          <div className="w-full lg:w-[55%] relative h-[400px] sm:h-[500px] lg:h-[700px] mt-12 lg:mt-0 flex justify-end">
            <div className="relative w-full max-w-[700px] h-full flex justify-end items-center">
              <img 
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop"
                alt="Healthy food bowl"
                className="w-[120%] lg:w-[130%] aspect-square object-cover rounded-full shadow-2xl absolute right-[-10%] lg:right-[-20%]"
              />
            </div>
          </div>
        </div>
      </main>

      {/* PAGE 2: AI Vision Engine */}
      <section className="bg-white py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col lg:flex-row gap-16 lg:gap-24 items-center relative min-h-[70vh]">
          {/* 3 Pills Images */}
          <div className="w-full lg:w-1/2 flex gap-4 md:gap-6 justify-center lg:justify-start">
            <div className="w-24 sm:w-32 md:w-40 h-[280px] sm:h-[340px] md:h-[400px] rounded-[100px] overflow-hidden shadow-xl transform -translate-y-8 bg-[#E9C46A] relative">
              <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop" alt="Ingredients" className="w-full h-full object-cover mix-blend-overlay opacity-90 absolute inset-0" />
            </div>
            <div className="w-24 sm:w-32 md:w-40 h-[280px] sm:h-[340px] md:h-[400px] rounded-[100px] overflow-hidden shadow-xl transform translate-y-8 bg-[#A7C9A4] relative">
              <img src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=800&auto=format&fit=crop" alt="Ingredients" className="w-full h-full object-cover mix-blend-overlay opacity-90 absolute inset-0" />
            </div>
            <div className="w-24 sm:w-32 md:w-40 h-[280px] sm:h-[340px] md:h-[400px] rounded-[100px] overflow-hidden shadow-xl transform -translate-y-4 bg-[#F2F2F2] relative">
              <img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=800&auto=format&fit=crop" alt="Ingredients" className="w-full h-full object-cover absolute inset-0" />
            </div>
          </div>

          <div className="w-full lg:w-1/2 max-w-lg">
            <div className="w-10 h-1 bg-[#1D1E1C] mb-8" />
            <span className="uppercase tracking-widest text-sm font-bold text-emerald-600 mb-4 block">Feature 01</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#1D1E1C] leading-tight">AI Vision Engine</h2>
            <p className="text-[#4A4B49] text-lg leading-relaxed mb-8">
              Fresh organic vegetables, seasonal fruits, whole grains, and lean proteins. 
              Our advanced AI identifies every ingredient instantly from a simple photo. 
              No more manual bar-code scanning or searching databases—just snap and track.
            </p>
            <div className="flex gap-4">
              {[
                "https://images.unsplash.com/photo-1582284540020-8acbe03f4924?q=80&w=200&auto=format&fit=crop", 
                "https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?q=80&w=200&auto=format&fit=crop", 
                "https://images.unsplash.com/photo-1614735241165-6756e1df61ab?q=80&w=200&auto=format&fit=crop", 
                "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=200&auto=format&fit=crop", 
              ].map((src, i) => (
                <div key={i} className="w-12 h-12 rounded-full overflow-hidden shadow-sm bg-white border border-black/5 flex items-center justify-center p-1 hover:-translate-y-1 transition-transform">
                  <img src={src} alt="Ingredient" className="w-full h-full object-cover rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PAGE 3: Smart Macros & Analytics */}
      <section className="bg-[#1D1E1C] text-white py-32 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col-reverse lg:flex-row gap-16 lg:gap-24 items-center relative min-h-[70vh]">
          
          <div className="w-full lg:w-1/2 max-w-lg z-10">
            <div className="w-10 h-1 bg-white mb-8" />
            <span className="uppercase tracking-widest text-sm font-bold text-emerald-400 mb-4 block">Feature 02</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Smart Macro Tracking</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Gain crystal-clear insights into your daily nutrition. We break down your meals into precise proteins, carbs, and fats. 
              Understand your eating patterns with gorgeous, easy-to-read charts that guide you towards your fitness goals.
            </p>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">✓</div>
                Calorie budgeting & tracking
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">✓</div>
                Detailed macronutrient splits
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">✓</div>
                Weekly trend analysis
              </li>
            </ul>
          </div>

          <div className="w-full lg:w-1/2 relative h-[400px] md:h-[500px]">
             {/* Abstract techy/macro image */}
             <div className="absolute inset-0 bg-gradient-to-r from-[#1D1E1C] to-transparent z-10 w-1/4" />
             <img 
               src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
               alt="Analytics Dashboard" 
               className="w-full h-full object-cover rounded-3xl opacity-80 shadow-2xl"
             />
          </div>

        </div>
      </section>

      {/* PAGE 4: Vertex AI Meal Plans & Footer */}
      <section className="bg-[#E9F0E5] py-32 relative">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col lg:flex-row gap-16 lg:gap-24 items-center min-h-[60vh]">
          
          <div className="w-full lg:w-1/2 relative h-[400px] md:h-[500px]">
             <img 
               src="https://images.pexels.com/photos/793759/pexels-photo-793759.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
               alt="Meal Prep" 
               className="w-full h-full object-cover rounded-[40px] shadow-2xl"
             />
             <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-xl max-w-[250px]">
               <div className="text-emerald-700 font-bold mb-1">Generated Plan</div>
               <div className="text-sm text-slate-600">"7-day high protein Mediterranean diet"</div>
             </div>
          </div>

          <div className="w-full lg:w-1/2 max-w-lg">
            <div className="w-10 h-1 bg-[#1D1E1C] mb-8" />
            <span className="uppercase tracking-widest text-sm font-bold text-emerald-600 mb-4 block">Feature 03</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#1D1E1C] leading-tight">Personalized Meal Plans</h2>
            <p className="text-[#4A4B49] text-lg leading-relaxed mb-8">
              Powered by Google Vertex AI, generate hyper-personalized, 7-day meal plans based on your specific dietary restrictions, goals, and flavor profiles. 
              It's like having a world-class nutritionist in your pocket.
            </p>
            {userId ? (
              <Link 
                href="/dashboard" 
                className="inline-flex items-center justify-center px-8 py-4 bg-[#1D1E1C] hover:bg-black text-white font-medium rounded-full text-lg transition-all"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link 
                href="/sign-up" 
                className="inline-flex items-center justify-center px-8 py-4 bg-[#1D1E1C] hover:bg-black text-white font-medium rounded-full text-lg transition-all"
              >
                Start your journey today
              </Link>
            )}
          </div>

        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="bg-white py-12 border-t border-black/5 text-center text-sm text-slate-500">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div className="font-bold text-lg text-[#1D1E1C] mb-4 md:mb-0">NutriAI.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#1D1E1C] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#1D1E1C] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#1D1E1C] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
