import React from "react";

export default function ActivityHeader({ title, subtitle, image }) {
  return (
    <section className="relative h-[70vh] min-h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform scale-105"
          style={{ filter: "brightness(0.8)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center">
        <div className="text-white max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Disponible hoy</span>
          </div>

          <h1 className="text-6xl font-black mb-6 leading-tight">{title}</h1>
          <p className="text-2xl opacity-95 font-light leading-relaxed">
            {subtitle}
          </p>

          <div className="flex items-center gap-4 mt-8">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-sm">⭐ 4.9</span>
              <span className="text-white/70">(128 reviews)</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-sm">🏆 Guías certificados</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
