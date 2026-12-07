import { useState } from "react";
import {
  Globe,
  Smartphone,
  Wrench,
  CheckCircle2,
  ArrowRight,
  Send,
  MapPin,
} from "lucide-react";

const WEB3FORMS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

export default function App() {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.target);
    formData.append("access_key", WEB3FORMS_KEY);
    formData.append("subject", "New Inquiry — Kagesite.com");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-[#0D4F3C] selection:text-white">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur border-b border-zinc-800/80">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-3 font-extrabold text-xl tracking-tight text-white"
          >
            <div className="w-9 h-9 rounded-full  bg-white flex items-center justify-center shadow-sm">
              <img
                src="/kagesite_icon.png"
                alt="Kagesite Logo"
                className="w-full h-full object-contain rounded-full p-0.5"
              />
            </div>
            <span className="tracking-wider">
              KAGE<span className="text-emerald-400">SITE</span>
            </span>
          </a>

          <nav className="hidden sm:flex items-center gap-6 text-sm text-zinc-400">
            <a href="#services" className="hover:text-white transition">
              What We Build
            </a>
            <a href="#approach" className="hover:text-white transition">
              How It Works
            </a>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0D4F3C] hover:bg-[#136850] border border-emerald-500/30 text-white font-bold text-sm transition"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 text-emerald-300" />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(13,79,60,0.35),transparent_55%)]" />
        <div className="relative max-w-5xl mx-auto px-4 py-20 sm:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D4F3C]/40 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-6">
              <MapPin className="w-3.5 h-3.5" />
              <span>Based in Orem, UT • Serving Utah County Trades</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5">
              Fast Websites &amp; Field Software Built for{" "}
              <span className="text-emerald-400">Local Contractors.</span>
            </h1>

            <p className="text-lg text-zinc-300 leading-relaxed mb-8">
              We build high-converting, mobile-first websites and practical digital
              tools for concrete, excavation, fencing, and construction crews—without
              bloated agency retainers or tech headaches.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D4F3C] hover:bg-[#136850] border border-emerald-500/30 text-white font-bold text-base shadow-lg shadow-emerald-950/50 transition"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4 text-emerald-300" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 font-semibold text-base transition"
              >
                <span>See What We Build</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="max-w-5xl mx-auto px-4 py-16 sm:py-24">
        <div className="max-w-xl mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
            Capabilities
          </p>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Zero-Fluff Digital Tools for the Trades
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-lg bg-[#0D4F3C]/60 border border-emerald-500/25 text-emerald-400 flex items-center justify-center mb-4">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              Contractor Websites
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Clean, mobile-first sites showcasing your real project photos,
              Google reviews, and tap-to-call quote requests—built to load fast
              on any phone.
            </p>
          </div>

          <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-lg bg-[#0D4F3C]/60 border border-emerald-500/25 text-emerald-400 flex items-center justify-center mb-4">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              Lead Capture &amp; Routing
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Direct quote forms and automated follow-up workflows that send
              homeowner inquiries straight to your phone so you never lose a bid.
            </p>
          </div>

          <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-lg bg-[#0D4F3C]/60 border border-emerald-500/25 text-emerald-400 flex items-center justify-center mb-4">
              <Wrench className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              Custom Con-Tech Apps
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Purpose-built web apps for material takeoffs, millwork ordering,
              and jobsite intake workflows tailored to construction operations.
            </p>
          </div>
        </div>
      </section>

      {/* Why Kagesite */}
      <section
        id="approach"
        className="border-y border-zinc-900 bg-zinc-900/40 py-16 sm:py-20"
      >
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
              Why Kagesite
            </p>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-4">
              Built by Someone Who Knows Construction &amp; Code
            </h2>
            <p className="text-zinc-300 text-sm leading-relaxed">
              Most web agencies overcharge local tradesmen for slow templates
              and lock them into long contracts. We keep things transparent,
              fast, and grounded in how crews actually win work in Utah.
            </p>
          </div>

          <div className="space-y-4">
            {[
              "You own your domain name outright from day one",
              "Flat-rate builds with zero mandatory agency retainers",
              "Built on modern, ultra-fast cloud infrastructure",
              "Local Orem, Utah developer—real human support",
            ].map((point, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 bg-zinc-950/80 border border-zinc-800/80 rounded-xl p-4"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-zinc-200">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-3xl mx-auto px-4 py-16 sm:py-24">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
            Contact
          </p>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">
            Let&apos;s Talk About Your Project
          </h2>
          <p className="text-zinc-400 text-sm">
            Need a fast website for your crew or a custom tool for your shop?
            Drop a quick note below.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-zinc-400 mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="John Doe"
                className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-zinc-400 mb-1.5">
                Phone or Email *
              </label>
              <input
                type="text"
                name="contact"
                required
                placeholder="(801) 555-0199"
                className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-zinc-400 mb-1.5">
              Business / Trade
            </label>
            <input
              type="text"
              name="business"
              placeholder="e.g., Wasatch Concrete LLC"
              className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-zinc-400 mb-1.5">
              How Can We Help? *
            </label>
            <textarea
              name="message"
              rows="3"
              required
              placeholder="Tell us a bit about what you're looking to build..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full py-3.5 px-6 rounded-xl bg-[#0D4F3C] hover:bg-[#136850] border border-emerald-500/30 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60"
          >
            <Send className="w-4 h-4 text-emerald-300" />
            <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
          </button>

          {status === "success" && (
            <p className="text-sm font-semibold text-emerald-400 text-center">
              Message received—we&apos;ll follow up shortly.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm font-semibold text-red-400 text-center">
              Something went wrong. Please try again in a moment.
            </p>
          )}
        </form>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Kagesite LLC • Orem, Utah
      </footer>
    </div>
  );
}