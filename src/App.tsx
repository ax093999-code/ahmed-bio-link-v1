import { useState, useRef } from 'react';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { FaGlobe, FaInstagram, FaWhatsapp, FaTelegram, FaXTwitter, FaFacebook } from 'react-icons/fa6';

const LINK_DATA = [
  { id: 'website', title: 'My Website', subtitle: 'Visit my official website', url: 'https://ahmedfayez.com', Icon: FaGlobe },
  { id: 'instagram', title: 'Instagram', subtitle: 'Follow me on Instagram', url: 'https://www.instagram.com/ahmedfayez203?igsh=cGZrb2RsOHZ5MHB3', target: '_blank', Icon: FaInstagram },
  { id: 'whatsapp', title: 'WhatsApp', subtitle: 'Chat with me on WhatsApp', url: 'https://wa.me/201061402280', target: '_blank', Icon: FaWhatsapp },
  { id: 'telegram', title: 'Telegram', subtitle: 'Message me on Telegram', url: 'https://t.me/AF_046', target: '_blank', Icon: FaTelegram },
  { id: 'twitter', title: 'X', subtitle: 'Follow my updates on X', url: 'https://x.com/AhmedFa83110583', target: '_blank', Icon: FaXTwitter },
  { id: 'facebook', title: 'Facebook', subtitle: 'Visit my Facebook profile', url: 'https://www.facebook.com/profile.php?id=100066710433594', target: '_blank', Icon: FaFacebook },
];

function LinkCard({ link }: { link: typeof LINK_DATA[0] }) {
  const [ripples, setRipples] = useState<{ id: number, x: number, y: number, size: number }[]>([]);
  const [pointerPos, setPointerPos] = useState<{ x: number, y: number } | null>(null);
  const cardRef = useRef<HTMLAnchorElement>(null);

  const updatePointerPos = (clientX: number, clientY: number) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    setPointerPos({ x, y });
    return { x, y, rect };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    // Haptic feedback for touch devices
    if (e.pointerType === 'touch' && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(50);
    }

    const pos = updatePointerPos(e.clientX, e.clientY);
    if (!pos) return;
    const size = Math.max(pos.rect.width, pos.rect.height);

    const newRipple = { id: Date.now(), x: pos.x, y: pos.y, size };
    setRipples(prev => [...prev, newRipple]);

    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== newRipple.id));
    }, 600);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    // Only track pointer move for mouse to avoid capturing scroll coordinates incorrectly
    if (e.pointerType === 'mouse') {
      updatePointerPos(e.clientX, e.clientY);
    }
  };

  const handlePointerLeave = () => {
    setPointerPos(null);
  };

  const handleTouchStart = () => {
    // Fallback haptic for older iOS Safari which might not fire pointerdown correctly
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = rect.width / 2;
      const y = rect.height / 2;
      const size = Math.max(rect.width, rect.height);
      const newRipple = { id: Date.now(), x, y, size };
      setRipples(prev => [...prev, newRipple]);

      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== newRipple.id));
      }, 600);
    }
  };

  return (
    <div className="relative flex flex-col w-full">
      <a 
        ref={cardRef}
        href={link.url}
        target={link.target}
        rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
        aria-label={`${link.title} - ${link.subtitle}${link.target === '_blank' ? ' (opens in a new tab)' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
        onTouchStart={handleTouchStart}
        onKeyDown={handleKeyDown}
        className="w-full bg-gradient-to-br from-[#1c1c22]/80 to-[#0f0f13]/80 backdrop-blur-md border border-[#1f2937]/50 rounded-xl flex items-center no-underline cursor-pointer group hover:from-[#1a1a22]/95 hover:to-[#0f0f13]/95 hover:border-[#00d4ff]/50 active:from-[#1c1c22]/90 active:to-[#0f0f13]/90 active:border-[#00d4ff]/30 focus-visible:from-[#1a1a22]/95 focus-visible:to-[#0f0f13]/95 focus-visible:border-[#00d4ff]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080a] transition-all duration-300 active:duration-75 shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(0,212,255,0.15),0_8px_20px_rgba(0,0,0,0.5)] active:shadow-[inset_0_2px_8px_rgba(0,0,0,0.6)] focus-visible:shadow-[0_0_20px_rgba(0,212,255,0.15),0_8px_20px_rgba(0,0,0,0.5)] hover:-translate-y-1 active:translate-y-0 hover:scale-[1.015] active:scale-[0.98] focus-visible:-translate-y-1 focus-visible:scale-[1.015] z-10 relative overflow-hidden select-none touch-manipulation"
      >
        <div className="absolute inset-0 z-0 pointer-events-none rounded-xl overflow-hidden">
          {/* Spotlight only on slightly larger screens where hover/mouse is expected */}
          {pointerPos && (
             <div 
               className="hidden sm:block absolute inset-0 transition-opacity duration-300 ease-out z-0 pointer-events-none mix-blend-screen"
               style={{
                 background: `radial-gradient(circle 250px at ${pointerPos.x}px ${pointerPos.y}px, rgba(0,212,255,0.15), transparent)`
               }}
             />
          )}
          {ripples.map(ripple => (
            <span
              key={ripple.id}
              className="absolute bg-[#00d4ff] rounded-full animate-ripple"
              style={{
                left: ripple.x,
                top: ripple.y,
                width: ripple.size,
                height: ripple.size,
              }}
            />
          ))}
        </div>
        <div className="relative z-10 w-full py-3.5 px-4 sm:py-4 sm:px-5 flex items-center">
        <div 
          className="w-[42px] h-[42px] sm:w-[48px] sm:h-[48px] rounded-lg bg-[rgba(0,212,255,0.15)] flex items-center justify-center mr-4 text-[#00d4ff] flex-shrink-0 transition-all duration-300 group-active:duration-75 shadow-[inset_0_0_12px_rgba(0,212,255,0.2),0_0_15px_rgba(0,212,255,0.3)] group-hover:bg-[#00d4ff] group-hover:text-black group-hover:shadow-[0_0_20px_rgba(0,212,255,0.6)] group-active:bg-[rgba(0,212,255,0.8)] group-active:text-black group-active:shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)] group-active:scale-[0.95] group-focus-visible:bg-[#00d4ff] group-focus-visible:text-black group-focus-visible:shadow-[0_0_20px_rgba(0,212,255,0.6)]"
          aria-hidden="true"
        >
          <link.Icon size={22} className="sm:w-[24px] sm:h-[24px] drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)] group-hover:drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] group-active:drop-shadow-none group-focus-visible:drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] transition-all duration-300 group-active:duration-75" />
        </div>
        
        <div className="flex-1 text-left min-w-0 pr-2" aria-hidden="true">
          <span className="block font-semibold text-[15px] sm:text-[16px] mb-0.5 text-white break-words transition-colors duration-300 group-active:duration-75 group-hover:text-[#00d4ff] group-active:text-[#00d4ff] group-focus-visible:text-[#00d4ff]">
            {link.title}
          </span>
          <span className="block text-[12px] sm:text-[13px] text-[#94a3b8] break-words transition-colors duration-300 group-active:duration-75 group-hover:text-white/80 group-active:text-white/80 group-focus-visible:text-white/80 line-clamp-1">
            {link.subtitle}
          </span>
        </div>
        
        <div 
          className={`text-[18px] text-[#94a3b8] opacity-50 flex-shrink-0 transition-all duration-300 group-active:duration-75 group-hover:opacity-100 group-hover:text-[#00d4ff] group-hover:translate-x-1 group-active:opacity-100 group-active:text-[#00d4ff] group-active:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:text-[#00d4ff] group-focus-visible:translate-x-1`}
          aria-hidden="true"
        >
          <ChevronRight size={20} strokeWidth={2.5} className="drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)]" />
        </div>
        </div>
      </a>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-[100dvh] bg-[#08080a] text-white font-sans flex justify-center overflow-x-hidden relative">
      
      {/* Main Container - responsive width */}
      <main className="w-full max-w-[100%] sm:max-w-[540px] md:max-w-[640px] relative flex flex-col shadow-2xl bg-[#08080a] min-h-[100dvh] sm:border-x sm:border-[#1f2937]/30 z-10 overflow-hidden mx-auto">
        
        {/* Hero Background Image scoped strictly to this container */}
        <div className="absolute top-0 inset-x-0 h-[65vh] sm:h-[60vh] z-0 pointer-events-none">
          <div 
            className="w-full h-full bg-cover bg-[center_25%] bg-no-repeat"
            style={{ backgroundImage: "url('https://res.cloudinary.com/dxjlwbm7f/image/upload/f_auto,q_auto/ChatGPT_Image_May_4_2026_12_01_24_AM_hdzurt')" }}
          ></div>
          {/* Tiny subtle fade just at the very edge to avoid a sharp cut, removing the big fog */}
          <div className="absolute inset-x-0 bottom-[-2px] h-16 bg-gradient-to-t from-[#08080a] to-transparent"></div>
        </div>

        {/* Content wrapper */}
        <div className="relative z-10 flex flex-col w-full px-5 pb-12 pt-[32vh] sm:pt-[30vh] flex-grow">
          
          <div className="mb-6 sm:mb-8 flex flex-col items-center text-center">
            <h1 className="text-[26px] sm:text-[32px] md:text-[36px] font-bold tracking-[0.12em] [word-spacing:0.2em] -translate-x-1 mb-1.5 uppercase text-white [text-shadow:0_4px_16px_rgba(0,0,0,1),0_2px_8px_rgba(0,0,0,0.9)] relative">
              AHMED FAYEZ
            </h1>
            <p className="text-[12px] sm:text-[13px] md:text-[14px] text-[#94a3b8] uppercase tracking-[0.2em] font-medium [text-shadow:0_2px_8px_rgba(0,0,0,1),0_1px_4px_rgba(0,0,0,0.9)] relative">
              My digital world in one link.
            </p>
          </div>

          {/* Links Container */}
          <div className="flex flex-col gap-4 w-full">
            {LINK_DATA.map((link) => (
              <LinkCard key={link.id} link={link} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
