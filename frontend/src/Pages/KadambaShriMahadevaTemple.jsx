import React, { useEffect, useState } from "react"
import DestinationFooter from "../Components/DestinationFooter"
import templeImageOne from "../assets/Temple1.webp"
import templeImageTwo from "../assets/Temple2.webp"

if (!document.getElementById("vex-fonts")) {
  const link = document.createElement("link")
  link.id = "vex-fonts"
  link.rel = "stylesheet"
  link.href =
    "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@400;500;600&display=swap"
  document.head.appendChild(link)
}

const globalStyle = `
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  .vex-font-display { font-family: 'Playfair Display', Georgia, serif; }
  .vex-font-body    { font-family: 'DM Sans', sans-serif; }
  .vex-hero-title {
    background: linear-gradient(90deg, #fbbf24 0%, #f97316 40%, #fbbf24 80%, #f97316 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 3s linear infinite;
  }
  .vex-section-title {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 1.6rem;
    font-weight: 700;
    position: relative;
    display: inline-block;
  }
  .vex-section-title::after {
    content: '';
    position: absolute;
    bottom: -6px;
    left: 0;
    width: 40px;
    height: 3px;
    background: #f97316;
    border-radius: 2px;
  }
`

const gallery = [templeImageOne, templeImageTwo]

const highlights = [
  {
    icon: "🪨",
    title: "Basalt stone architecture",
    text: "The temple’s distinctive basalt stone construction and intricate carvings make it a remarkable example of Goa’s historic architecture.",
  },
  {
    icon: "🌿",
    title: "A forest setting",
    text: "Surrounded by dense greenery in the Western Ghats, Tambdi Surla offers a peaceful escape for nature and history lovers.",
  },
  {
    icon: "🚗",
    title: "A scenic journey",
    text: "The drive to Tambdi Surla is part of the experience, taking you away from the beaches and crowds into a quieter side of Goa.",
  },
  {
    icon: "🌧️",
    title: "Monsoon travel tip",
    text: "The monsoon makes the surroundings especially beautiful. Take care on the roads, which can become slippery in wet weather.",
  },
]

const KadambaShriMahadevaTemple = () => {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentImage((current) => (current + 1) % gallery.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="vex-font-body w-full overflow-x-hidden bg-[#fcf6e8] text-black">
      <style>{globalStyle}</style>

      <div className="relative h-[78vh] min-h-140 w-full overflow-hidden">
        {gallery.map((image, index) => (
          <img
            key={image}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              index === currentImage ? "opacity-100" : "opacity-0"
            }`}
            src={image}
            alt={`Kadamba Shri Mahadeva Temple, view ${index + 1}`}
            fetchPriority={index === 0 ? "high" : "low"}
          />
        ))}
        <div className="absolute inset-0 bg-linear-to-b from-black/75 via-black/45 to-[#1b1408]/90" />

        <div className="relative z-10 flex h-full items-center justify-center px-6 py-12 text-center">
          <div className="max-w-3xl">
            <p className="mb-4 inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1 text-[0.7rem] uppercase tracking-[0.3em] text-[#fde68a]">
              Tambdi Surla • Western Ghats
            </p>
            <h1 className="vex-font-display vex-hero-title" style={{ fontSize: "clamp(2.4rem, 8vw, 4.2rem)" }}>
              Kadamba Shri Mahadeva Temple
            </h1>
            <h2 className="mt-4 text-lg font-medium text-white/90 sm:text-xl">
              A 12th-century sanctuary in Goa’s green heart
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              Hidden deep within the lush forests of the Western Ghats, Tambdi Surla is an offbeat escape where ancient stonework meets quiet forest surroundings.
            </p>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2" aria-label="Temple image gallery">
          {gallery.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Show temple image ${index + 1}`}
              aria-current={index === currentImage}
              onClick={() => setCurrentImage(index)}
              className={`h-2.5 rounded-full border border-white/70 transition-all ${
                index === currentImage ? "w-8 bg-white" : "w-2.5 bg-white/45"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-8">
          <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
            <div className="rounded-[28px] border border-[#f1dfb2] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
              <div className="mb-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#fff7d6] px-3 py-1 text-sm font-medium text-[#8a5a00]">12th Century</span>
                <span className="rounded-full bg-[#fff7d6] px-3 py-1 text-sm font-medium text-[#8a5a00]">Basalt Stone</span>
                <span className="rounded-full bg-[#fff7d6] px-3 py-1 text-sm font-medium text-[#8a5a00]">Forest Escape</span>
              </div>
              <h3 className="vex-section-title" style={{ fontSize: "1.35rem", marginBottom: 12 }}>
                History held in stone
              </h3>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4b4b4b" }}>
                Dating back to the 12th century, this ancient temple is known for its unique basalt stone architecture and intricate carvings. Its quiet setting among dense greenery makes it a memorable stop for anyone drawn to history, architecture and nature.
              </p>
            </div>

            <div className="rounded-[28px] border border-[#f1dfb2] bg-[#fff7e6] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.05)]">
              <h4 style={{ fontWeight: 700, fontSize: "1.05rem", marginBottom: 14 }}>Plan your visit</h4>
              <div className="space-y-3 text-sm text-[#4b4b4b]">
                <p><strong>Location:</strong> Tambdi Surla, Goa</p>
                <p><strong>Timings:</strong> 8:30 AM – 5:30 PM</p>
                <p><strong>Setting:</strong> Western Ghats forest</p>
                <p><strong>Best for:</strong> History, architecture and nature</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {highlights.map((item) => (
              <div key={item.title} className="rounded-3xl border border-[#efe0b8] bg-white p-7 shadow-[0_16px_45px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(0,0,0,0.08)]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff2c8] text-2xl">{item.icon}</div>
                <h3 className="vex-section-title" style={{ fontSize: "1.15rem", marginBottom: 10 }}>{item.title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: "#5b5b5b" }}>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="rounded-[28px] border border-[#edd9a9] bg-[#fffdf7] p-8 text-center shadow-[0_16px_45px_rgba(0,0,0,0.04)]">
            <h3 className="vex-font-display" style={{ fontWeight: 700, fontSize: "1.5rem", marginBottom: 10 }}>
              Find your way to Tambdi Surla
            </h3>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: "#5b5b5b", maxWidth: 700, margin: "0 auto 18px" }}>
              Plan your route to this forest-side heritage site and take care on the roads, especially during the monsoon.
            </p>
            <a
              href="https://share.google/26eHZWmMgq4Z3Bt8j"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-linear-to-r from-orange-500 to-amber-400 px-5 py-3 font-bold text-stone-950 no-underline"
            >
              🗺️ View on Google Maps
            </a>
            <DestinationFooter />
          </div>
        </div>
      </div>
    </div>
  )
}

export default KadambaShriMahadevaTemple
