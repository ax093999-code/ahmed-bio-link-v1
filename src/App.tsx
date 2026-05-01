import { ChevronRight } from 'lucide-react';
import { FaGlobe, FaInstagram, FaWhatsapp, FaTelegram, FaXTwitter, FaFacebook } from 'react-icons/fa6';

const LINK_DATA = [
  { id: 'website', title: 'My Website', subtitle: 'Visit my official website', url: '#', Icon: FaGlobe },
  { id: 'instagram', title: 'Instagram', subtitle: 'Follow me on Instagram', url: 'https://www.instagram.com/ahmedfayez203?igsh=cGZrb2RsOHZ5MHB3', target: '_blank', Icon: FaInstagram },
  { id: 'whatsapp', title: 'WhatsApp', subtitle: 'Chat with me on WhatsApp', url: 'https://wa.me/201061402280', target: '_blank', Icon: FaWhatsapp },
  { id: 'telegram', title: 'Telegram', subtitle: 'Message me on Telegram', url: 'https://t.me/AF_046', target: '_blank', Icon: FaTelegram },
  { id: 'twitter', title: 'X', subtitle: 'Follow my updates on X', url: 'https://x.com/AhmedFa83110583', target: '_blank', Icon: FaXTwitter },
  { id: 'facebook', title: 'Facebook', subtitle: 'Visit my Facebook profile', url: 'https://www.facebook.com/profile.php?id=100066710433594', target: '_blank', Icon: FaFacebook },
];

export default function App() {
  return (
    <div className="min-h-[100dvh] bg-[#08080a] text-white font-sans flex justify-center overflow-x-hidden">
      
      {/* Main Container - locks the width on Desktop/Tablet to keep proportions identical to Mobile */}
      <main className="w-full max-w-[480px] relative flex flex-col shadow-2xl bg-[#08080a] min-h-[100dvh] sm:border-x sm:border-[#1f2937]/30">
        
        {/* Hero Background Image scoped strictly to this container */}
        <div className="absolute top-0 inset-x-0 h-[45vh] sm:h-[40vh] z-0 pointer-events-none">
          <div 
            className="w-full h-full bg-cover bg-[50%_25%] bg-no-repeat"
            style={{ backgroundImage: "url('https://res-console.cloudinary.com/dmmbeuysp/thumbnails/transform/v1/image/upload/v1/Q2hhdEdQVF9JbWFnZV9NYXlfMl8yMDI2XzEyXzAyXzUyX0FNX3Buazgydg==/template_primary')" }}
          ></div>
          {/* Gradient strictly to blend image into the solid dark background below */}
          <div className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-[#08080a] via-[#08080a]/70 to-transparent"></div>
        </div>

        {/* Content wrapper */}
        <div className="relative z-10 flex flex-col w-full px-5 pb-12 pt-[32vh] sm:pt-[30vh] flex-grow">
          
          {/* Glow effect behind the top of the text */}
          <div className="absolute top-[32vh] sm:top-[30vh] left-1/2 w-[300px] h-[300px] bg-[#00d4ff] rounded-full blur-[140px] opacity-15 -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10"></div>
          
          <div className="mb-6 flex flex-col items-center text-center">
            <h1 className="text-[26px] sm:text-[32px] font-bold tracking-[0.12em] [word-spacing:0.2em] -translate-x-1 mb-1.5 uppercase text-white [text-shadow:0_4px_16px_rgba(0,0,0,1),0_2px_8px_rgba(0,0,0,0.9)]">
              AHMED FAYEZ
            </h1>
            <p className="text-[12px] sm:text-[13px] text-[#94a3b8] uppercase tracking-[0.2em] font-medium [text-shadow:0_2px_8px_rgba(0,0,0,1),0_1px_4px_rgba(0,0,0,0.9)]">
              My digital world in one link.
            </p>
          </div>
          
          {/* Links Container */}
          <div className="flex flex-col gap-3.5 w-full">
            {LINK_DATA.map((link) => (
              <a 
                key={link.id}
                href={link.url}
                target={link.target}
                rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
                aria-label={`${link.title} - ${link.subtitle}${link.target === '_blank' ? ' (opens in a new tab)' : ''}`}
                className="w-full bg-gradient-to-br from-[#1c1c22]/80 to-[#0f0f13]/80 backdrop-blur-md border border-[#1f2937]/50 rounded-xl py-3.5 px-4 sm:py-4 sm:px-5 flex items-center no-underline cursor-pointer group hover:from-[#1a1a22]/95 hover:to-[#0f0f13]/95 hover:border-[#00d4ff]/50 focus-visible:from-[#1a1a22]/95 focus-visible:to-[#0f0f13]/95 focus-visible:border-[#00d4ff]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080a] transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(0,212,255,0.15),0_8px_20px_rgba(0,0,0,0.5)] focus-visible:shadow-[0_0_20px_rgba(0,212,255,0.15),0_8px_20px_rgba(0,0,0,0.5)] hover:-translate-y-1 hover:scale-[1.015] focus-visible:-translate-y-1 focus-visible:scale-[1.015]"
              >
                <div 
                  className="w-[42px] h-[42px] sm:w-[48px] sm:h-[48px] rounded-lg bg-[rgba(0,212,255,0.15)] flex items-center justify-center mr-4 text-[#00d4ff] flex-shrink-0 transition-all duration-300 shadow-[inset_0_0_12px_rgba(0,212,255,0.2),0_0_15px_rgba(0,212,255,0.3)] group-hover:bg-[#00d4ff] group-hover:text-black group-hover:shadow-[0_0_20px_rgba(0,212,255,0.6)] group-focus-visible:bg-[#00d4ff] group-focus-visible:text-black group-focus-visible:shadow-[0_0_20px_rgba(0,212,255,0.6)]"
                  aria-hidden="true"
                >
                  <link.Icon size={22} className="sm:w-[24px] sm:h-[24px] drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)] group-hover:drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] group-focus-visible:drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] transition-all duration-300" />
                </div>
                
                <div className="flex-1 text-left min-w-0 pr-2">
                  <span className="block font-semibold text-[15px] sm:text-[16px] mb-0.5 text-white break-words transition-colors group-hover:text-[#00d4ff] group-focus-visible:text-[#00d4ff]">
                    {link.title}
                  </span>
                  <span className="block text-[12px] sm:text-[13px] text-[#94a3b8] break-words transition-colors group-hover:text-white/80 group-focus-visible:text-white/80">
                    {link.subtitle}
                  </span>
                </div>
                
                <div 
                  className="text-[18px] text-[#94a3b8] opacity-50 flex-shrink-0 transition-all duration-300 group-hover:opacity-100 group-hover:text-[#00d4ff] group-hover:translate-x-1 group-focus-visible:opacity-100 group-focus-visible:text-[#00d4ff] group-focus-visible:translate-x-1"
                  aria-hidden="true"
                >
                  <ChevronRight size={20} strokeWidth={2.5} className="drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)]" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
