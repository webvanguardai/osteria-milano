"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

/* ─── DATA ─────────────────────────────────────────────────── */
const MENU = [
  {
    category: "Antipasti",
    items: [
      { name: "Burrata e Pomodori", desc: "Fresh burrata, heirloom tomatoes, aged balsamic, Sicilian sea salt", price: "AED 68" },
      { name: "Carpaccio di Manzo", desc: "Paper-thin Wagyu beef, truffle oil, rocket, shaved Grana Padano", price: "AED 85" },
      { name: "Polpo alla Griglia", desc: "Grilled octopus, chickpea purée, smoked paprika, preserved lemon", price: "AED 92" },
    ],
  },
  {
    category: "Primi",
    items: [
      { name: "Tagliatelle al Ragù", desc: "Hand-rolled tagliatelle, slow-braised Piedmontese beef ragù, Parmigiano", price: "AED 105" },
      { name: "Risotto ai Porcini", desc: "Carnaroli rice, dried porcini mushrooms, white wine, aged Pecorino", price: "AED 115" },
      { name: "Pappardelle al Tartufo", desc: "Wide ribbons of pasta, black truffle butter, crispy pancetta, chives", price: "AED 145" },
    ],
  },
  {
    category: "Secondi",
    items: [
      { name: "Branzino al Forno", desc: "Whole roasted sea bass, capers, cherry tomatoes, olive oil, fine herbs", price: "AED 175" },
      { name: "Agnello in Crosta", desc: "Herb-crusted rack of lamb, rosemary jus, Tuscan white bean purée", price: "AED 210" },
      { name: "Filetto di Vitello", desc: "Veal fillet, gremolata, saffron risotto cake, truffle jus", price: "AED 235" },
    ],
  },
];

const TESTIMONIALS = [
  {
    quote: "The most authentic Italian meal I've had outside of Milan. The pasta is extraordinary — you can taste the heritage in every bite.",
    author: "Sophia M.",
    origin: "Frequent Guest",
  },
  {
    quote: "Osteria Milano has mastered the art of Italian hospitality. Warm, refined, and genuinely soulful. My go-to for special occasions.",
    author: "James R.",
    origin: "Dubai Foodie",
  },
  {
    quote: "The truffle pappardelle alone is worth the visit. Outstanding wine list, impeccable service — a jewel in DIFC.",
    author: "Layla K.",
    origin: "Regular Guest",
  },
];

/* ─── COMPONENTS ────────────────────────────────────────────── */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-charcoal/95 backdrop-blur-md shadow-2xl" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <a href="#hero" className="font-serif text-2xl text-cream tracking-wide">
            Osteria <span className="text-terracotta italic">Milano</span>
          </a>
        </motion.div>

        {/* Desktop */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="hidden md:flex items-center gap-8">
          {["Menu", "Story", "Reserve", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-cream/80 hover:text-terracotta transition-colors duration-300 text-sm tracking-widest uppercase font-medium">
              {item}
            </a>
          ))}
          <a href="#reserve" className="bg-terracotta text-cream px-5 py-2.5 text-sm tracking-widest uppercase font-medium hover:bg-terracotta/90 transition-colors duration-300">
            Reserve
          </a>
        </motion.div>

        {/* Mobile toggle */}
        <button className="md:hidden text-cream" onClick={() => setMenuOpen(!menuOpen)}>
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-cream transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-cream transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-cream transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-charcoal/98 border-t border-cream/10">
            <div className="px-6 py-6 flex flex-col gap-5">
              {["Menu", "Story", "Reserve", "Contact"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="text-cream/80 hover:text-terracotta transition-colors text-sm tracking-widest uppercase">
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal" />
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-terracotta text-sm tracking-[0.4em] uppercase mb-6 font-medium"
        >
          DIFC · Dubai
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-serif text-6xl md:text-8xl text-cream leading-none mb-6"
        >
          Where Milan<br /><span className="italic text-terracotta">Meets Dubai.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-cream/75 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Handcrafted pasta, curated Italian wines, and the timeless warmth of la cucina tradizionale — in the heart of Dubai's financial district.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#reserve"
            className="bg-terracotta text-cream px-8 py-4 text-sm tracking-widest uppercase font-semibold hover:bg-terracotta/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(196,112,74,0.4)]"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="border border-cream/40 text-cream px-8 py-4 text-sm tracking-widest uppercase font-semibold hover:border-terracotta hover:text-terracotta transition-all duration-300"
          >
            View Menu
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-terracotta to-transparent mx-auto" />
      </motion.div>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu" className="py-28 px-6 bg-charcoal">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-terracotta text-xs tracking-[0.5em] uppercase mb-4">La Cucina</p>
          <h2 className="font-serif text-5xl md:text-6xl text-cream italic">The Menu</h2>
          <div className="w-16 h-px bg-terracotta mx-auto mt-6" />
        </motion.div>

        <div className="space-y-20">
          {MENU.map((section, si) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: si * 0.1 }}
            >
              <div className="flex items-center gap-6 mb-10">
                <h3 className="font-serif text-3xl text-terracotta italic">{section.category}</h3>
                <div className="flex-1 h-px bg-cream/10" />
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {section.items.map((item, ii) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: ii * 0.1 }}
                    className="border border-cream/10 p-6 hover:border-terracotta/40 transition-all duration-300 group"
                  >
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <h4 className="font-serif text-lg text-cream group-hover:text-terracotta transition-colors duration-300 leading-tight">{item.name}</h4>
                      <span className="text-terracotta font-semibold text-sm whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="text-cream/55 text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center text-cream/40 text-xs mt-14 tracking-widest uppercase"
        >
          Seasonal menu · All prices in AED · VAT included
        </motion.p>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="py-28 px-6 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551218372-a8789b81b253?w=900&q=80"
                alt="Chef Marco Ferretti in the kitchen"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-terracotta p-8 hidden lg:block">
              <p className="font-serif text-cream text-4xl font-bold">22</p>
              <p className="text-cream/80 text-xs tracking-widest uppercase mt-1">Years of Craft</p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="lg:pl-8"
          >
            <p className="text-terracotta text-xs tracking-[0.5em] uppercase mb-5">Our Heritage</p>
            <h2 className="font-serif text-5xl text-cream italic leading-tight mb-8">
              The Kitchen
            </h2>
            <div className="space-y-5 text-cream/70 leading-relaxed">
              <p>
                Osteria Milano was born from a single conviction: that the soul of Italian cooking belongs not in a chef's ambition, but in the land itself. Our story began in a small trattoria in the Navigli district of Milan, where Chef Marco Ferretti first learned to make pasta by hand at age seven.
              </p>
              <p>
                After two decades refining his craft across Rome, Florence, and Venice, Marco arrived in Dubai with a clear mission — to bring the true flavours of la cucina italiana to the Middle East. Not reinvented. Not modernised. Authentic.
              </p>
              <p>
                Every ingredient is sourced with obsessive care: San Marzano tomatoes from Campania, aged Parmigiano Reggiano from Emilia-Romagna, 00 flour milled in Lombardy. The pasta is made fresh each morning. The ragu simmers for six hours.
              </p>
            </div>
            <div className="mt-10 pt-10 border-t border-cream/10 flex items-center gap-6">
              <div>
                <p className="font-serif text-cream text-lg">Chef Marco Ferretti</p>
                <p className="text-cream/50 text-sm mt-1">Head Chef & Founder · Milan, 1978</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-28 px-6 bg-charcoal overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-terracotta text-xs tracking-[0.5em] uppercase mb-4">From Our Guests</p>
          <h2 className="font-serif text-5xl text-cream italic">Testimonials</h2>
          <div className="w-16 h-px bg-terracotta mx-auto mt-6" />
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="border border-cream/10 p-8 hover:border-terracotta/30 transition-all duration-300"
            >
              <p className="text-terracotta text-4xl font-serif leading-none mb-4">"</p>
              <p className="text-cream/80 text-base leading-relaxed mb-6 italic font-serif">
                {t.quote}
              </p>
              <div className="border-t border-cream/10 pt-5">
                <p className="text-cream font-semibold text-sm">{t.author}</p>
                <p className="text-cream/50 text-xs mt-1 tracking-widest uppercase">{t.origin}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reserve() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch("https://formspree.io/f/placeholder", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="reserve" className="py-28 px-6 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-terracotta text-xs tracking-[0.5em] uppercase mb-4">Your Table Awaits</p>
          <h2 className="font-serif text-5xl text-cream italic">Reserve a Table</h2>
          <div className="w-16 h-px bg-terracotta mx-auto mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {status === "success" ? (
              <div className="border border-olive/40 p-10 text-center">
                <p className="font-serif text-3xl text-terracotta italic mb-3">Grazie!</p>
                <p className="text-cream/70">Your reservation request has been received. We'll confirm shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { name: "name", label: "Full Name", type: "text", placeholder: "Your name" },
                  { name: "email", label: "Email Address", type: "email", placeholder: "your@email.com" },
                  { name: "phone", label: "Phone Number", type: "tel", placeholder: "+971 xx xxx xxxx" },
                  { name: "date", label: "Date", type: "date", placeholder: "" },
                  { name: "guests", label: "Number of Guests", type: "number", placeholder: "2" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="text-cream/60 text-xs tracking-widest uppercase block mb-2">{field.label}</label>
                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      required
                      className="w-full bg-charcoal border border-cream/15 text-cream px-4 py-3 text-sm placeholder:text-cream/30 focus:outline-none focus:border-terracotta transition-colors duration-300"
                    />
                  </div>
                ))}
                <div>
                  <label className="text-cream/60 text-xs tracking-widest uppercase block mb-2">Special Requests</label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Dietary requirements, special occasions..."
                    className="w-full bg-charcoal border border-cream/15 text-cream px-4 py-3 text-sm placeholder:text-cream/30 focus:outline-none focus:border-terracotta transition-colors duration-300 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-terracotta text-cream py-4 text-sm tracking-widest uppercase font-semibold hover:bg-terracotta/90 transition-all duration-300 disabled:opacity-60"
                >
                  {status === "sending" ? "Sending..." : "Request Reservation"}
                </button>
                {status === "error" && (
                  <p className="text-red-400 text-sm text-center">Something went wrong. Please try WhatsApp instead.</p>
                )}
              </form>
            )}

            <a
              href="https://wa.me/971585324519"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 mt-6 border border-olive/40 px-6 py-4 text-cream/80 hover:text-cream hover:border-olive transition-all duration-300 group"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-olive group-hover:fill-cream transition-colors" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span className="text-sm tracking-widest uppercase">Reserve via WhatsApp</span>
            </a>
          </motion.div>

          {/* Map + Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="overflow-hidden h-72 border border-cream/10">
              <iframe
                title="Osteria Milano — DIFC Dubai"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.8)" }}
                loading="lazy"
                allowFullScreen
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.5786!2d55.2820!3d25.2114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f42857496f435%3A0x2c27aefd6b72870!2sDIFC%2C%20Dubai!5e0!3m2!1sen!2sae!4v1"
              />
            </div>
            <div className="space-y-4 text-cream/70 text-sm">
              <div className="flex items-start gap-3">
                <span className="text-terracotta mt-0.5">📍</span>
                <div>
                  <p className="text-cream font-medium">Location</p>
                  <p>Gate Avenue, DIFC, Dubai, UAE</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-terracotta mt-0.5">🕐</span>
                <div>
                  <p className="text-cream font-medium">Hours</p>
                  <p>Daily · Lunch 12:00–15:30 · Dinner 19:00–23:30</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-terracotta mt-0.5">📞</span>
                <div>
                  <p className="text-cream font-medium">Contact</p>
                  <p>+971 58 532 4519</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-[#0D0D0D] border-t border-cream/10 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <p className="font-serif text-2xl text-cream mb-2">Osteria <span className="italic text-terracotta">Milano</span></p>
            <p className="text-cream/50 text-sm leading-relaxed mt-3">
              Authentic Italian fine dining in the heart of DIFC Dubai. La tradizione italiana, portata a Dubai.
            </p>
          </div>
          <div>
            <p className="text-cream/40 text-xs tracking-widest uppercase mb-4">Navigate</p>
            <div className="space-y-2">
              {["Menu", "Story", "Reserve", "Contact"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="block text-cream/60 hover:text-terracotta transition-colors text-sm">
                  {item}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-cream/40 text-xs tracking-widest uppercase mb-4">Follow Us</p>
            <div className="flex gap-4">
              {["Instagram", "Facebook", "TripAdvisor"].map((s) => (
                <a key={s} href="#" className="text-cream/50 hover:text-terracotta transition-colors text-sm">{s}</a>
              ))}
            </div>
            <p className="text-cream/40 text-xs mt-5">Gate Avenue, DIFC, Dubai</p>
            <p className="text-cream/40 text-xs">+971 58 532 4519</p>
          </div>
        </div>
        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/30 text-xs">© 2025 Osteria Milano. All rights reserved.</p>
          <p className="text-cream/20 text-xs">
            Demo site by <span className="text-terracotta/60">Web Vanguard</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* Floating WhatsApp */
function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/971585324519"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </motion.a>
  );
}

/* ─── PAGE ───────────────────────────────────────────────────── */
export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Menu />
      <Story />
      <Testimonials />
      <Reserve />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
