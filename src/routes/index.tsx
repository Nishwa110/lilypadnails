import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Instagram, Mail, MessageCircle, Heart, Sparkles, Flower2 } from "lucide-react";
import logo from "@/assets/lilypad-logo.png.asset.json";
import frog from "@/assets/lilypad-frog.png.asset.json";
import checkeredBg from "@/assets/lilypad-checkered-bg.jpg.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
});

type Section = "home" | "sets" | "supplies" | "custom" | "shipping" | "contact";

const menu: { id: Section; label: string; doodle: string }[] = [
  { id: "home", label: "Home", doodle: "🌸" },
  { id: "sets", label: "Nail Sets", doodle: "💅" },
  { id: "supplies", label: "Supplies & Tools", doodle: "✂️" },
  { id: "custom", label: "Custom Orders", doodle: "✨" },
  { id: "shipping", label: "Shipping & Policies", doodle: "📦" },
  { id: "contact", label: "Contact Us", doodle: "💌" },
];

function Index() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<Section>("home");

  const go = (s: Section) => { setSection(s); setOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div
      className="min-h-screen relative overflow-x-hidden"
      style={{ backgroundImage: `linear-gradient(rgba(253,247,240,0.52), rgba(253,247,240,0.52)), url(${checkeredBg.url})`, backgroundSize: "auto, 420px", backgroundBlendMode: "normal, normal" }}
    >
      <div className="min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b-2 border-dashed border-pink-deep/40">
          <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2 sm:py-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <button onClick={() => go("home")} className="flex min-w-0 items-center gap-1 sm:gap-2 relative">
              <img src={frog.url} alt="" aria-hidden className="h-8 sm:h-12 md:h-14 shrink-0 hop" />
              <img src={logo.url} alt="Lilypad Nails" className="h-14 sm:h-20 md:h-24 wiggle" />
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="doodle-border bg-white px-3 sm:px-4 py-2 flex items-center gap-1 sm:gap-2 shrink-0 hover:bg-pink/30 transition-colors"
            >
              <Menu className="w-5 h-5 text-pink-deep" />
              <span className="font-hand text-lg sm:text-xl text-pink-deep">menu</span>
            </button>
          </div>
        </header>

        {/* Doodle Menu Overlay */}
        {open && (
          <div className="fixed inset-0 z-50 overflow-y-auto" style={{ backgroundImage: `linear-gradient(rgba(253,247,240,0.6), rgba(253,247,240,0.6)), url(${checkeredBg.url})`, backgroundSize: "auto, 420px" }}>
            <div className="min-h-screen flex flex-col">
              <div className="flex justify-between items-center p-3 sm:p-4 max-w-6xl mx-auto w-full gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <img src={frog.url} alt="" aria-hidden className="h-10 sm:h-14 shrink-0 hop" />
                  <img src={logo.url} alt="" className="h-14 sm:h-20" />
                </div>
                <button onClick={() => setOpen(false)} aria-label="Close" className="doodle-border bg-white p-2 shrink-0">
                  <X className="w-6 h-6 text-pink-deep" />
                </button>
              </div>
              <nav className="flex-1 flex flex-col items-center justify-center gap-3 sm:gap-4 p-4 sm:p-6">
                {menu.map((m, i) => (
                  <button
                    key={m.id}
                    onClick={() => go(m.id)}
                    className="doodle-card px-5 sm:px-8 py-3 sm:py-4 w-full max-w-md text-left hover:scale-105 transition-transform"
                    style={{ transform: `rotate(${i % 2 ? -1.5 : 1.5}deg)` }}
                  >
                    <span className="font-display text-2xl sm:text-3xl md:text-4xl text-pink-deep">
                      {m.doodle} {m.label}
                    </span>
                  </button>
                ))}
              </nav>
              <p className="text-center font-hand text-lg text-pink-deep/70 pb-6">made with 🌷 in pakistan</p>
            </div>
          </div>
        )}

        {/* Main */}
        <main className="max-w-6xl mx-auto px-3 sm:px-4 py-8 sm:py-10 md:py-16">
          {section === "home" && <Home go={go} />}
          {section === "sets" && <Sets />}
          {section === "supplies" && <Supplies />}
          {section === "custom" && <Custom />}
          {section === "shipping" && <Shipping />}
          {section === "contact" && <Contact />}
        </main>

        <footer className="border-t-2 border-dashed border-pink-deep/40 py-8 text-center">
          <p className="font-hand text-2xl text-pink-deep">lilypadnails.pk</p>
          <p className="font-body text-sm text-muted-foreground mt-1">© {new Date().getFullYear()} Lilypad Nails · handmade with love</p>
        </footer>
      </div>
    </div>
  );
}

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="text-center mb-10">
      <h1 className="font-display text-4xl sm:text-5xl md:text-7xl text-pink-deep inline-block relative">
        {children}
        <svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full h-3" preserveAspectRatio="none">
          <path d="M2,6 Q50,2 100,6 T198,6" fill="none" stroke="var(--sage)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </h1>
      {sub && <p className="mt-6 font-hand text-xl sm:text-2xl text-foreground/70">{sub}</p>}
    </div>
  );
}

function Home({ go }: { go: (s: Section) => void }) {
  return (
    <div className="space-y-16">
      <section className="text-center relative">
        <img src={frog.url} alt="" aria-hidden className="hidden md:block absolute -top-4 -left-4 w-32 hop" />
        <img src={frog.url} alt="" aria-hidden className="hidden md:block absolute top-10 -right-4 w-24 float-slow -scale-x-100" />
        <div className="inline-block float-slow">
          <img src={logo.url} alt="Lilypad Nails" className="mx-auto w-64 sm:w-80 md:w-[28rem] max-w-full drop-shadow-md" />
        </div>
        <img src={frog.url} alt="" aria-hidden className="md:hidden mx-auto w-24 sm:w-32 -mt-2 hop" />
        <h2 className="mt-6 font-hand text-2xl sm:text-3xl md:text-4xl text-pink-deep">tiny art. big feels. 🌸</h2>
        <p className="mt-4 max-w-xl mx-auto font-body text-base sm:text-lg text-foreground/80">
          Handmade press-on nail sets, supplies, and custom designs — made one lilypad at a time in Pakistan.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="https://api.whatsapp.com/send?phone=923301561394" target="_blank" rel="noreferrer" className="doodle-border bg-pink-deep text-white px-5 sm:px-6 py-3 font-hand text-lg sm:text-xl hover:scale-105 transition inline-block">💅 Order on WhatsApp</a>
          <a href="https://www.instagram.com/lilypadnails.pk?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" className="doodle-border bg-white text-pink-deep px-5 sm:px-6 py-3 font-hand text-lg sm:text-xl hover:scale-105 transition inline-block">✨ Instagram DM</a>
        </div>
      </section>

      <section className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {[
          { icon: <Heart className="w-8 h-8" />, title: "Handmade", body: "Every set painted by hand with tiny brushes and big love." },
          { icon: <Sparkles className="w-8 h-8" />, title: "Custom Designs", body: "Dream it up — we'll paint it. Perfect for weddings, birthdays, and everyday cute." },
          { icon: <Flower2 className="w-8 h-8" />, title: "Made in Pakistan", body: "Small batch, shipped countrywide with lots of packaging love." },
        ].map((c, i) => (
          <div key={i} className="doodle-card p-6 text-center" style={{ transform: `rotate(${i === 1 ? 0 : i === 0 ? -1 : 1}deg)` }}>
            <div className="inline-flex p-3 rounded-full bg-pink/40 text-pink-deep mb-3">{c.icon}</div>
            <h3 className="font-display text-3xl text-pink-deep">{c.title}</h3>
            <p className="mt-2 font-body text-foreground/80">{c.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

function Sets() {
  return (
    <div>
      <SectionTitle sub="new sets dropping soon — stay tuned 🌷">Nail Sets</SectionTitle>
      <div className="doodle-card p-10 max-w-2xl mx-auto text-center">
        <div className="text-6xl mb-4">💅✨</div>
        <h3 className="font-display text-4xl text-pink-deep">Coming Soon!</h3>
        <p className="mt-4 font-hand text-2xl text-foreground/80">
          Our handmade nail sets are being painted right now.
        </p>
        <p className="mt-2 font-body text-foreground/70">
          Follow us on Instagram <a className="text-pink-deep underline" href="https://www.instagram.com/lilypadnails.pk?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer">@lilypadnails.pk</a> to be the first to see the drops!
        </p>
      </div>
    </div>
  );
}

function Supplies() {
  const items = [
    { name: "Nail Glue", note: "Long-lasting hold" },
    { name: "Adhesive Tabs", note: "Gentle, reusable wear" },
    { name: "Nail File & Buffer", note: "Prep like a pro" },
    { name: "Cuticle Pusher", note: "Wooden, salon quality" },
    { name: "Alcohol Prep Pads", note: "For the perfect stick" },
    { name: "Nail Kit Bundle", note: "Everything you need" },
  ];
  return (
    <div>
      <SectionTitle sub="everything you need for the perfect application 🧴">Nail Supplies & Tools</SectionTitle>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <div key={it.name} className="doodle-card p-6" style={{ transform: `rotate(${(i % 3) - 1}deg)` }}>
            <h3 className="font-display text-2xl text-pink-deep">{it.name}</h3>
            <p className="font-hand text-lg text-foreground/70 mt-1">{it.note}</p>
            <p className="mt-4 font-hand text-xl text-sage-foreground">
              <a href="https://api.whatsapp.com/send?phone=923301561394" target="_blank" rel="noreferrer" className="underline text-pink-deep">DM to order 💌</a>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Custom() {
  return (
    <div>
      <SectionTitle sub="bring your dream design to life 🎨">Custom Orders</SectionTitle>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="doodle-card p-8">
          <h3 className="font-display text-3xl text-pink-deep">How it works</h3>
          <ol className="mt-4 space-y-3 font-body text-foreground/80">
            <li><span className="font-hand text-2xl text-pink-deep mr-2">1.</span>DM us your inspo, colors & vibe on <a href="https://www.instagram.com/lilypadnails.pk?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" className="underline text-pink-deep">Instagram</a> or <a href="https://api.whatsapp.com/send?phone=923301561394" target="_blank" rel="noreferrer" className="underline text-pink-deep">WhatsApp</a>.</li>
            <li><span className="font-hand text-2xl text-pink-deep mr-2">2.</span>We'll send a quote and sizing kit info.</li>
            <li><span className="font-hand text-2xl text-pink-deep mr-2">3.</span>Confirm & pay 50% advance to start your set.</li>
            <li><span className="font-hand text-2xl text-pink-deep mr-2">4.</span>2–3 weeks processing (or add rush 🚀).</li>
            <li><span className="font-hand text-2xl text-pink-deep mr-2">5.</span>Shipped straight to your door 📦</li>
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://api.whatsapp.com/send?phone=923301561394" target="_blank" rel="noreferrer" className="doodle-border bg-pink-deep text-white px-4 py-2 font-hand text-lg inline-block">💬 WhatsApp</a>
            <a href="https://www.instagram.com/lilypadnails.pk?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" className="doodle-border bg-white text-pink-deep px-4 py-2 font-hand text-lg inline-block">📸 Instagram</a>
          </div>
        </div>
        <div className="doodle-card p-8">
          <h3 className="font-display text-3xl text-pink-deep">Perfect for</h3>
          <ul className="mt-4 space-y-2 font-hand text-2xl text-foreground/80">
            <li>💍 Bridal & mehndi sets</li>
            <li>🎂 Birthdays</li>
            <li>🎄 Holidays & Eid</li>
            <li>💖 Just because</li>
          </ul>
          <p className="mt-6 font-body text-foreground/70">
            No design too tiny, too glittery, or too extra. Send us the vision — we'll make it happen.
          </p>
        </div>
      </div>
    </div>
  );
}

function Shipping() {
  const policies = [
    { t: "Processing Time", b: "All nail set orders take 2–3 weeks to hand-paint and prep. Need it sooner? Rush order charges available — just ask!" },
    { t: "Returns & Exchanges", b: "Because nail sets are custom & handmade, they can't be returned or exchanged." },
    { t: "Quality Promise 💖", b: "If there's ever an issue with quality or damage, contact us right away and we'll send a new set or issue a full refund. No fuss." },
    { t: "Shipping", b: "We ship nationwide across Pakistan. You'll get a tracking number as soon as your set is on its way." },
    { t: "Sizing", b: "First-time customer? Order a sizing kit to make sure your set fits like a dream." },
    { t: "Care", b: "With proper care, sets can be reused! Full care instructions come tucked inside every order." },
  ];
  return (
    <div>
      <SectionTitle sub="the little print, made cute 📮">Shipping & Policies</SectionTitle>
      <div className="grid md:grid-cols-2 gap-6">
        {policies.map((p, i) => (
          <div key={p.t} className="doodle-card p-6" style={{ transform: `rotate(${i % 2 ? -0.7 : 0.7}deg)` }}>
            <h3 className="font-display text-2xl text-pink-deep">{p.t}</h3>
            <p className="mt-2 font-body text-foreground/80">{p.b}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  const items = [
    { icon: <Instagram className="w-6 h-6" />, label: "Instagram", value: "@lilypadnails.pk", href: "https://www.instagram.com/lilypadnails.pk?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" },
    { icon: <MessageCircle className="w-6 h-6" />, label: "WhatsApp", value: "+92 330 1561394", href: "https://api.whatsapp.com/send?phone=923301561394" },
    { icon: <Mail className="w-6 h-6" />, label: "Email", value: "lilypadnails.pk@gmail.com", href: "mailto:lilypadnails.pk@gmail.com" },
  ];
  return (
    <div>
      <SectionTitle sub="we'd love to hear from you 💌">Contact Us</SectionTitle>
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {items.map((c, i) => (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noreferrer"
            className="doodle-card p-6 text-center hover:scale-105 transition-transform block"
            style={{ transform: `rotate(${i === 1 ? 0 : i === 0 ? -1.5 : 1.5}deg)` }}
          >
            <div className="inline-flex p-3 rounded-full bg-pink/40 text-pink-deep">{c.icon}</div>
            <h3 className="mt-3 font-display text-2xl text-pink-deep">{c.label}</h3>
            <p className="mt-1 font-hand text-xl text-foreground/80 break-words">{c.value}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
