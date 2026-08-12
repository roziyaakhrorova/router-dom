import { useLocation } from 'react-router-dom';

export default function LocationIndicator() {
  const location = useLocation();

  return (
    <div className="hidden items-center gap-2 rounded-full border border-white/8 bg-white/4 px-3 py-1.5 text-xs text-slate-400 lg:flex">
      <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
      <span className="font-mono tracking-wide">
        {location.pathname}
        {location.search && (
          <span className="text-violet-glow">{location.search}</span>
        )}
      </span>
    </div>
  );
}
