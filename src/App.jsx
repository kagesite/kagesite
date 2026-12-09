import { useState } from "react";
import {
    Globe,
    Smartphone,
    CheckCircle2,
    ArrowRight,
    Send,
    MapPin,
    Zap,
} from "lucide-react";

export default function App() {
    const [status, setStatus] = useState("idle");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");

        const formData = new FormData(e.target);
        const payload = Object.fromEntries(formData.entries());

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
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
        <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-kage selection:text-white">
            {/* Top Navbar */}
            <header className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur border-b border-zinc-800/80">
                <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
                    <a
                        href="#"
                        className="flex items-center gap-3 font-extrabold text-xl tracking-tight text-white"
                    >
                        <div className="w-9 h-9">
                            <img
                                src="/VOLT_OL.png"
                                // src="/LIGHT_GREY_SOLID.png"
                                alt="Kagesite Logo"
                                className="w-full h-full"
                            />
                        </div>
                        {/* <span className="tracking-widest">
                            KAGE
                            <span className="text-kage-amber">SITE</span>
                        </span> */}
                        <div className="w-36">
                            <img src="/SPLIT_KAGESITE_W-V.png" alt="" className="w-full h-full " />
                        </div>
                    </a>

                    <nav className="hidden sm:flex items-center gap-6 text-sm text-zinc-400">
                        <a
                            href="#services"
                            className="hover:text-kage-amber transition"
                        >
                            What I Build
                        </a>
                        <a
                            href="#approach"
                            className="hover:text-kage-amber transition"
                        >
                            Why Kagesite
                        </a>
                        <a
                            href="#about"
                            className="hover:text-kage-amber transition"
                        >
                            About
                        </a>
                    </nav>

                    <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-kage hover:bg-kage-hover border border-kage-light/40 text-white font-bold text-sm transition"
                    >
                        <span>Start a Project</span>
                        <ArrowRight className="w-4 h-4 text-kage-tint" />
                    </a>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative overflow-hidden border-b border-zinc-900">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(51,65,85,0.45),transparent_55%)]" />
                <div
                    className="absolute inset-0 pointer-events-none opacity-35"
                    style={{
                        backgroundImage: `
                            linear-gradient(to right, rgba(34, 153, 119, 0.16) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(34, 153, 119, 0.16) 1px, transparent 1px)
                        `,
                        backgroundSize: "40px 40px",
                        maskImage:
                            "radial-gradient(ellipse 80% 75% at 70% 35%, black 35%, transparent 100%)",
                        WebkitMaskImage:
                            "radial-gradient(ellipse 80% 75% at 70% 35%, black 35%, transparent 100%)",
                    }}
                />
                <div className="relative max-w-5xl mx-auto px-4 py-20 sm:py-28">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-kage-amber/10 border border-kage-amber/30 text-kage-amber text-xs font-semibold mb-6">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>
                                Based in Orem, UT • Serving Utah Businesses
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5">
                            Simple, Clean Websites Built for{" "}
                            <span className="text-kage-light">
                                Local Businesses.
                            </span>
                        </h1>

                        <p className="text-lg text-zinc-300 leading-relaxed mb-8">
                            I build simple, clean websites for local service
                            businesses, from cleaning crews to trade
                            contractors. No monthly agency retainers, no
                            long-term contracts. Just a straightforward site that
                            helps customers call you.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3.5">
                            <a
                                href="#contact"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-kage hover:bg-kage-hover border border-kage-light/40 text-white font-bold text-base shadow-lg shadow-kage/30 transition"
                            >
                                <span>Get in Touch</span>
                                <ArrowRight className="w-4 h-4 text-kage-tint" />
                            </a>
                            <a
                                href="#services"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 hover:border-kage-amber/40 font-semibold text-base transition"
                            >
                                <span>See What I Build</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section
                id="services"
                className="max-w-5xl mx-auto px-4 py-16 sm:py-24"
            >
                <div className="max-w-xl mb-12">
                    <p className="text-xs font-bold uppercase tracking-widest text-kage-amber mb-2">
                        Capabilities
                    </p>
                    <h2 className="text-3xl font-extrabold text-white tracking-tight">
                        Zero-Fluff Websites for Local Service Businesses
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-zinc-900/70 border border-zinc-800 hover:border-kage-light/40 rounded-2xl p-6 transition">
                        <div className="w-10 h-10 rounded-lg bg-kage/60 border border-kage-light/35 text-kage-tint flex items-center justify-center mb-4">
                            <Globe className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">
                            Custom Service Websites
                        </h3>
                        <p className="text-sm text-zinc-400 leading-relaxed">
                            Simple, clean, mobile-first sites showcasing your
                            work, Google reviews, and tap-to-call buttons, built
                            so customers can reach you in seconds on any phone.
                        </p>
                    </div>

                    <div className="bg-zinc-900/70 border border-zinc-800 hover:border-kage-amber/40 rounded-2xl p-6 transition">
                        <div className="w-10 h-10 rounded-lg bg-kage-amber/15 border border-kage-amber/30 text-kage-amber flex items-center justify-center mb-4">
                            <Smartphone className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">
                            Simple Quote Forms &amp; Call Buttons
                        </h3>
                        <p className="text-sm text-zinc-400 leading-relaxed">
                            Easy estimate forms and tap-to-call links that send
                            customer inquiries straight to your email or phone
                            so you never miss a lead.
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
                        <p className="text-xs font-bold uppercase tracking-widest text-kage-amber mb-2">
                            Why Kagesite
                        </p>
                        <h2 className="text-3xl font-extrabold text-white tracking-tight mb-4">
                            Built by Someone Who Knows Hard Work &amp; Code
                        </h2>
                        <p className="text-zinc-300 text-sm leading-relaxed">
                            Most web agencies have never worked a physical
                            service job. With{" "}
                            <span className="text-kage-amber font-semibold">
                                5+ years in construction
                            </span>
                            , I know what hard work actually looks like, and I
                            bring that same no-nonsense approach to your website
                            so customers can find you and call without the
                            headache.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-950/90 border border-zinc-800 text-xs font-semibold text-zinc-200">
                                <Zap className="w-3.5 h-3.5 text-kage-amber shrink-0" />
                                <span className="text-kage-amber font-extrabold">
                                    Flat-Rate
                                </span>
                                <span>No Retainers</span>
                            </div>
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-950/90 border border-zinc-800 text-xs font-semibold text-zinc-200">
                                <MapPin className="w-3.5 h-3.5 text-kage-amber shrink-0" />
                                <span className="text-kage-amber font-extrabold">
                                    Orem, UT
                                </span>
                                <span>Local Dev</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {[
                            "You own your domain name outright from day one",
                            "Flat-rate builds with zero mandatory agency retainers",
                            "Clean, dependable hosting with zero maintenance headaches",
                            "Local Orem, Utah developer with real human support",
                        ].map((point, idx) => (
                            <div
                                key={idx}
                                className="flex items-start gap-3 bg-zinc-950/80 border border-zinc-800/80 rounded-xl p-4"
                            >
                                <CheckCircle2 className="w-5 h-5 text-kage-amber shrink-0 mt-0.5" />
                                <span className="text-sm font-medium text-zinc-200">
                                    {point}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Me Section */}
            <section
                id="about"
                className="max-w-3xl mx-auto px-4 pt-16 sm:pt-20"
            >
                <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-6 sm:p-8">
                    <p className="text-xs font-bold uppercase tracking-widest text-kage-amber mb-2">
                        About Me
                    </p>
                    <h2 className="text-2xl font-extrabold text-white tracking-tight mb-3">
                        Utah Born. Hard-Work Built.
                    </h2>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                        Born and raised in Utah, I grew up around people who
                        taught me early on what hard work looks like. After{" "}
                        <span className="text-kage-amber font-semibold">
                            5+ years in construction
                        </span>{" "}
                        doing framing, roofing, flooring demo, landscaping, and
                        millwork, I started building websites for local
                        business owners. One flat rate, built by someone who
                        actually respects hard work.
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section
                id="contact"
                className="max-w-3xl mx-auto px-4 py-16 sm:py-24"
            >
                <div className="text-center mb-10">
                    <p className="text-xs font-bold uppercase tracking-widest text-kage-amber mb-2">
                        Contact
                    </p>
                    <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">
                        Let&apos;s Talk About Your Project
                    </h2>
                    <p className="text-zinc-400 text-sm">
                        Need a simple, clean website for your business? Drop a
                        quick note below.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-4"
                >
                    <input
                        type="checkbox"
                        name="botcheck"
                        tabIndex={-1}
                        autoComplete="off"
                        className="hidden"
                    />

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
                                className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-kage-light"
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
                                className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-kage-light"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase text-zinc-400 mb-1.5">
                            Business / Industry
                        </label>
                        <input
                            type="text"
                            name="business"
                            placeholder="e.g., Wasatch Cleaning Co."
                            className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-kage-light"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase text-zinc-400 mb-1.5">
                            How Can I Help? *
                        </label>
                        <textarea
                            name="message"
                            rows="3"
                            required
                            placeholder="Tell me a bit about what you're looking to build..."
                            className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-kage-light"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={status === "sending"}
                        className="w-full py-3.5 px-6 rounded-xl bg-kage hover:bg-kage-hover border border-kage-light/40 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        <Send className="w-4 h-4 text-kage-tint" />
                        <span>
                            {status === "sending"
                                ? "Sending..."
                                : "Send Message"}
                        </span>
                    </button>

                    {status === "success" && (
                        <p className="text-sm font-semibold text-kage-amber text-center">
                            Message received. I&apos;ll follow up shortly.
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