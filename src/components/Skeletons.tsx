"use client";

export function SurahCardSkeleton() {
  return (
    <div className="bg-white rounded-xl p-5 border border-gold-400/10 animate-pulse">
      <div className="flex items-center gap-4">
        <div className="w-11 h-11 rounded-full bg-gold-400/10 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gold-400/10 rounded w-3/4" />
          <div className="h-3 bg-gold-400/10 rounded w-1/2" />
        </div>
        <div className="w-16 h-8 bg-gold-400/10 rounded ml-auto" />
      </div>
    </div>
  );
}

export function AyahCardSkeleton() {
  return (
    <div className="bg-white rounded-xl p-6 border border-gold-400/10 animate-pulse">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-8 rounded-full bg-gold-400/10" />
        <div className="flex-1 h-px bg-gold-400/10" />
        <div className="w-12 h-3 bg-gold-400/10 rounded" />
      </div>
      <div className="space-y-3 mb-6">
        <div className="h-8 bg-gold-400/10 rounded w-full ml-auto" />
        <div className="h-8 bg-gold-400/10 rounded w-4/5 ml-auto" />
      </div>
      <div className="flex justify-center mb-4">
        <div className="w-4 h-4 bg-gold-400/10 rounded-full" />
      </div>
      <div className="space-y-2">
        <div className="h-4 bg-gold-400/10 rounded w-full" />
        <div className="h-4 bg-gold-400/10 rounded w-5/6" />
      </div>
    </div>
  );
}
