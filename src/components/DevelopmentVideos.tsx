"use client";

import React, { useState, useRef } from "react";
import {
  Video,
  MessageCircle,
  Phone,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Play,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/unionTownData";

interface VideoCardItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  src: string;
  poster: string;
  duration: string;
  highlights: string[];
}

const VIDEOS: VideoCardItem[] = [
  {
    id: "drone",
    tag: "On-Ground Aerial Update",
    title: "Union Town Drone Development Tour (Blocks A – F)",
    subtitle:
      "Real aerial footage of Kadir Topbas Chowk, Abdul Sattar Edhi Road Clock Tower, Site Office, Corporate HQ, Block C carpeting, Block D plazas & illuminated night skyline.",
    src: "/videos/union-town-drone.mp4",
    poster: "/images/drone-poster.webp",
    duration: "1:35 HD",
    highlights: [
      "E-Block Community Park fully landscaped",
      "Site Office & Corporate HQ nearing finish",
      "Active commercial vertical construction in Block D",
    ],
  },
  {
    id: "promo",
    tag: "Official Urdu Showcase",
    title: "Union Town — The Heart of Urban Lahore (Vision Film)",
    subtitle:
      "Complete Urdu presentation of Union Town's 2.5 km commercial corridor, 150-ft Pine Avenue connectivity, inaugurated parks, and urban lifestyle infrastructure.",
    src: "/videos/union-town-promo.mp4",
    poster: "/images/promo-poster.webp",
    duration: "1:46 HD",
    highlights: [
      "Direct 150-ft Pine Avenue & Edhi Road access",
      "LDA-approved urban master planning",
      "Prime location surrounded by developed Lahore",
    ],
  },
];

function ReliableVideoCard({ vid }: { vid: VideoCardItem }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isEnded, setIsEnded] = useState(false);

  const handlePlayClick = () => {
    const el = videoRef.current;
    if (!el) return;
    setIsEnded(false);
    setHasStarted(true);
    // Ensure iOS Safari inline attribute is explicitly set on the DOM node
    el.setAttribute("playsinline", "true");
    el.setAttribute("webkit-playsinline", "true");
    const playPromise = el.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback: if browser blocks unmuted programmatic play, try muted then allow user to unmute
        el.muted = true;
        el.play().catch(() => {});
      });
    }
  };

  const handleReplay = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    handlePlayClick();
  };

  return (
    <article className="rounded-3xl bg-[#111419] border border-gold-500/25 overflow-hidden shadow-luxury-dark flex flex-col">
      {/* Video Container with Explicit Mobile-Safe Tap-to-Play Overlay */}
      <div className="relative aspect-video bg-black">
        <video
          ref={videoRef}
          controls={hasStarted}
          playsInline
          preload="metadata"
          poster={vid.poster}
          onPlay={() => {
            setHasStarted(true);
            setIsEnded(false);
          }}
          onEnded={() => setIsEnded(true)}
          className="w-full h-full object-cover"
          {...({ "webkit-playsinline": "true" } as Record<string, string>)}
        >
          <source src={vid.src} type="video/mp4" />
          Your browser does not support HTML5 video playback.
        </video>

        {/* Custom Tap-to-Play Luxury Overlay (Ensures Reliable Single-Tap Playback on iOS & Android) */}
        {!hasStarted && !isEnded && (
          <button
            type="button"
            onClick={handlePlayClick}
            aria-label={`Play ${vid.title}`}
            className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/70 via-[#0B0D10]/20 to-transparent flex flex-col items-center justify-center group cursor-pointer focus:outline-none"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#D4AF37] via-[#E5C158] to-[#F0DA92] text-[#0B0D10] flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.55)] group-hover:scale-110 transition-transform duration-300 border-2 border-white/40">
              <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#0B0D10] ml-1" />
            </div>
            <span className="mt-3 px-3.5 py-1 rounded-full bg-[#0B0D10]/85 border border-gold-500/40 text-[11px] font-bold text-gold-200 tracking-wide backdrop-blur-sm">
              Tap to Play • {vid.duration}
            </span>
          </button>
        )}

        {/* Branded Tahir Brothers CTA End-Screen Overlay (Zero Lead Leakage!) */}
        {isEnded && (
          <div className="absolute inset-0 bg-[#0B0D10]/95 backdrop-blur-md flex flex-col items-center justify-center p-5 sm:p-6 text-center space-y-3.5">
            <img
              src="/images/tahir-logo-light.png"
              alt="Tahir Brothers Estate & Builders"
              width={68}
              height={68}
              className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
            />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">
                {SITE_CONFIG.brandName}
              </p>
              <p className="font-serif text-lg sm:text-xl font-bold text-white mt-1">
                Book Your Union Town Site Visit Today
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Direct Advisory: {SITE_CONFIG.mdName} ({SITE_CONFIG.phoneDisplay})
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href={buildWhatsAppUrl(
                  `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I just watched the "${vid.title}" video on your website and would like plot rates & site visit details.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#111419] hover:bg-[#19202a] text-white font-bold text-xs border border-gold-500/40"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Now</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#0B0D10] font-extrabold text-xs"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Direct</span>
              </a>
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Video Details */}
      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{vid.tag}</span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
            {vid.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {vid.subtitle}
          </p>
        </div>

        <ul className="space-y-1.5 pt-3 border-t border-white/10 text-xs text-slate-200">
          {vid.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function DevelopmentVideos() {
  return (
    <section
      id="videos"
      className="scroll-mt-24 py-20 lg:py-24 bg-[#0B0D10] text-white relative border-b border-gold-500/20 overflow-hidden"
    >
      <div className="hidden md:block absolute inset-0 bg-arch-grid opacity-35 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-500/40 text-gold-300 text-xs font-bold tracking-wider uppercase">
            <Video className="w-4 h-4 text-gold-400" />
            <span>Verified Ground Reality • HD Site Footage</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Watch Union Town Lahore Come to Life
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            See real on-ground development before you invest. Overseas buyers can also
            request a <strong className="text-gold-300">live WhatsApp video site tour</strong>{" "}
            directly with {SITE_CONFIG.mdName}.
          </p>
        </div>

        {/* 2-Column Cinema Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {VIDEOS.map((vid) => (
            <ReliableVideoCard key={vid.id} vid={vid} />
          ))}
        </div>
      </div>
    </section>
  );
}
