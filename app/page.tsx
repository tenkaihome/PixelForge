"use client";
import { UsernameGenerator } from "@/components/UsernameGenerator";
import { PasswordGenerator } from "@/components/PasswordGenerator";
import { AvatarGenerator } from "@/components/AvatarGenerator";
import { CoverGenerator } from "@/components/CoverGenerator";

export default function Home() {
  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-8 flex flex-col gap-12 py-10">
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-8">
        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500 drop-shadow-sm uppercase tracking-widest">
          PixelForge
        </h1>
        <p className="text-xl text-slate-400">Advanced Grid Toolkit</p>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        <div className="xl:col-span-1 border-2 border-amber-500/20 rounded-2xl p-6 md:p-10 bg-black/40 shadow-2xl hover:border-amber-500/50 transition-colors">
          <h2 className="text-3xl font-bold text-amber-400 mb-8 flex items-center gap-4"><span className="w-8 h-1 bg-amber-500"></span>Username</h2>
          <UsernameGenerator />
        </div>
        <div className="xl:col-span-1 border-2 border-amber-500/20 rounded-2xl p-6 md:p-10 bg-black/40 shadow-2xl hover:border-amber-500/50 transition-colors">
          <h2 className="text-3xl font-bold text-amber-400 mb-8 flex items-center gap-4"><span className="w-8 h-1 bg-amber-500"></span>Password</h2>
          <PasswordGenerator />
        </div>
        <div className="xl:col-span-2 border-2 border-amber-500/20 rounded-2xl p-6 md:p-10 bg-black/40 shadow-2xl hover:border-amber-500/50 transition-colors">
          <h2 className="text-3xl font-bold text-amber-400 mb-8 flex items-center gap-4"><span className="w-8 h-1 bg-amber-500"></span>Avatar Forge</h2>
          <AvatarGenerator />
        </div>
        <div className="xl:col-span-2 border-2 border-amber-500/20 rounded-2xl p-6 md:p-10 bg-black/40 shadow-2xl hover:border-amber-500/50 transition-colors">
          <h2 className="text-3xl font-bold text-amber-400 mb-8 flex items-center gap-4"><span className="w-8 h-1 bg-amber-500"></span>Cover Canvas</h2>
          <CoverGenerator />
        </div>
      </div>
    </div>
  );
}