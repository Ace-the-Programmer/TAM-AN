import { useEffect, useState, useRef } from "react";
import { Users, HandHeart } from "lucide-react";

// Hook to animate numbers
function useAnimateNumber(end: number, duration: number = 2000) {
  const [value, setValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTime = -1;
          
          const step = (timestamp: number) => {
            if (startTime === -1) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            // Ease out metric
            const easeProgress = progress * (2 - progress);
            setValue(Math.floor(easeProgress * end));
            
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setValue(end);
            }
          };
          
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  return { value, elementRef };
}

export function DashboardGrowth() {
  const regularActive = useAnimateNumber(75779, 2000);
  const associateActive = useAnimateNumber(259440, 2500);
  const yearsActive = useAnimateNumber(34, 1500);

  return (
    <div className="mt-10 mb-4 border-t border-border pt-10">
      <div className="mb-6">
        <p className="text-[11px] font-bold text-[#3b82f6] uppercase tracking-widest mb-1">TAM-AN BMPC</p>
        <h2 className="text-2xl font-black text-foreground tracking-tight">Our Growth in Numbers</h2>
      </div>

      <div className="flex overflow-x-auto pb-4 -mx-6 px-6 lg:mx-0 lg:px-0 gap-4 snap-x hide-scrollbar">
        {/* Card 1 */}
        <div 
          ref={regularActive.elementRef}
          className="relative shrink-0 w-64 lg:w-auto lg:flex-1 rounded-2xl bg-[#fffdf2] border border-amber-100/50 p-5 overflow-hidden snap-center shadow-sm"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="relative z-10 space-y-4">
             <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-[#3b82f6] border border-border/50">
                <Users className="w-6 h-6" />
             </div>
             <div>
                <p className="text-3xl font-black text-foreground tracking-tight">
                  {regularActive.value.toLocaleString()}
                </p>
                <p className="text-[10px] font-bold text-[#3b82f6] uppercase tracking-wide mt-1">
                  Regular Members
                </p>
             </div>
          </div>
        </div>

        {/* Card 2 */}
        <div 
          ref={associateActive.elementRef}
          className="relative shrink-0 w-64 lg:w-auto lg:flex-1 rounded-2xl bg-[#f4faff] border border-blue-100 p-5 overflow-hidden snap-center shadow-sm"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/80 rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="relative z-10 space-y-4">
             <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-[#3b82f6] border border-border/50">
                <Users className="w-6 h-6" />
             </div>
             <div>
                <p className="text-3xl font-black text-foreground tracking-tight">
                  {associateActive.value.toLocaleString()}
                </p>
                <p className="text-[10px] font-bold text-[#3b82f6] uppercase tracking-wide mt-1">
                  Associate Members
                </p>
             </div>
          </div>
        </div>

        {/* Card 3 */}
        <div 
          ref={yearsActive.elementRef}
          className="relative shrink-0 w-64 lg:w-auto lg:flex-1 rounded-2xl bg-[#f8f6ff] border border-purple-100 p-5 overflow-hidden snap-center shadow-sm"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="relative z-10 space-y-4">
             <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-[#3b82f6] border border-border/50">
                <HandHeart className="w-6 h-6" />
             </div>
             <div>
                <p className="text-3xl font-black text-foreground tracking-tight">
                  {yearsActive.value}
                </p>
                <p className="text-[10px] font-bold text-[#3b82f6] uppercase tracking-wide mt-1">
                  Years in Service
                </p>
             </div>
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
