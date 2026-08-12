import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Products", href: "#products" },
  { label: "For Agents", href: "#agents" },
  { label: "Community", href: "#community" },
];

const PRODUCTS = [
  {
    name: "Motor",
    copy: "Third-party and comprehensive cover for private and commercial vehicles.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M2 12V9l1.5-4h11L16 9v3" stroke="#E8650A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="13" r="1.6" stroke="#E8650A" strokeWidth="1.3" />
        <circle cx="13" cy="13" r="1.6" stroke="#E8650A" strokeWidth="1.3" />
        <path d="M2 12h1.4M14.6 12H16" stroke="#E8650A" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Health",
    copy: "Individual and group health plans with a nationwide hospital network.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M9 15.5S2.5 11.4 2.5 6.9A3.4 3.4 0 019 4.7a3.4 3.4 0 016.5 2.2c0 4.5-6.5 8.6-6.5 8.6z"
          stroke="#E8650A" strokeWidth="1.3" strokeLinejoin="round"
        />
        <path d="M4.5 9h1.8l1-1.8L8.6 10l1-2h3" stroke="#E8650A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Property",
    copy: "Protection for homes, offices, and commercial buildings against fire and damage.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M3 8.5L9 3l6 5.5" stroke="#E8650A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4.5 7.5V15h9V7.5" stroke="#E8650A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7.5 15v-4h3v4" stroke="#E8650A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Marine",
    copy: "Cargo and hull cover for goods and vessels in transit.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M3 11h12l-1.5 3.5a2 2 0 01-1.8 1.2H6.3a2 2 0 01-1.8-1.2L3 11z" stroke="#E8650A" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M6 11V4h3l2 3.5" stroke="#E8650A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 4v7" stroke="#E8650A" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Bonds",
    copy: "Performance, bid, and contract bonds for businesses of every size.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="4" y="2.5" width="10" height="13" rx="1.3" stroke="#E8650A" strokeWidth="1.3" />
        <path d="M6.5 8.2l1.5 1.5L11.5 6" stroke="#E8650A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Life",
    copy: "Term and whole-life plans built around your family's future.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2.5l5.5 2v4.3c0 3.6-2.4 6-5.5 6.7-3.1-.7-5.5-3.1-5.5-6.7V4.5L9 2.5z" stroke="#E8650A" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function Landing() {
  const navigate = useNavigate();
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowButton(true), 3500);
    return () => clearTimeout(t);
  }, []);

  const stats = [
    {
      label: "Open claims",
      value: "47",
      icon: (
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
          <rect x="2" y="4" width="11" height="9" rx="1.5" stroke="#E8650A" strokeWidth="1.3" />
          <path d="M5 4V3a2.5 2.5 0 015 0v1" stroke="#E8650A" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: "Pending tasks",
      value: "23",
      icon: (
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
          <circle cx="7.5" cy="7.5" r="5.5" stroke="#E8650A" strokeWidth="1.3" />
          <path d="M7.5 4.5v3l2 1.5" stroke="#E8650A" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F3] flex flex-col">
      {/* ── Sticky nav ── */}
      <nav className="bg-[#7A3500] px-6 flex items-center justify-between h-14 sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#E8650A] rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path d="M10 2L13 8H17L14 12L15.5 18L10 15L4.5 18L6 12L3 8H7L10 2Z" fill="white" />
            </svg>
          </div>
          <span className="text-white font-medium text-[14px]">Tangerine</span>
          <span className="text-white/50 text-[10px] tracking-widest uppercase ml-1">General Insurance</span>
        </div>

        <div className="hidden md:flex gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3 py-1.5 rounded-lg text-[13px] text-white/60 hover:text-white hover:bg-white/10 transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => navigate("/login")}
          className="text-white text-[13px] font-medium bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded-lg transition-all"
        >
          Log in
        </button>
      </nav>

      {/* ── Hero ── */}
      <div className="flex flex-col items-center px-4 pt-14 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white border border-[#ffe0c2] rounded-2xl p-5 w-full max-w-sm mb-4"
        >
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-[11px] text-gray-400 mb-1">Active policies</p>
              <p className="text-[22px] font-medium text-[#7A3500] tracking-tight">1,284</p>
            </div>
            <motion.span
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-[#FFF3E8] text-[#C45E00] text-[11px] font-medium px-3 py-1 rounded-full"
            >
              +12 this week
            </motion.span>
          </div>

          <svg width="100%" viewBox="0 0 320 72" fill="none">
            <defs>
              <linearGradient id="og" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E8650A" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#E8650A" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 60 L45 50 L90 54 L135 38 L180 42 L225 24 L270 28 L320 12 L320 72 L0 72Z"
              fill="url(#og)"
            />
            <motion.path
              d="M0 60 L45 50 L90 54 L135 38 L180 42 L225 24 L270 28 L320 12"
              stroke="#E8650A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, delay: 0.9, ease: "easeInOut" }}
            />
            <motion.circle
              cx="320" cy="12" r="4" fill="#E8650A"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.8 }}
            />
            <motion.circle
              cx="320" cy="12" r="8" fill="#E8650A" fillOpacity="0.2"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, delay: 2.8, repeat: Infinity }}
            />
          </svg>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 w-full max-w-sm mb-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.15 }}
              className="bg-white border border-[#ffe0c2] rounded-xl p-4"
            >
              <div className="w-7 h-7 bg-[#FFF3E8] rounded-lg flex items-center justify-center mb-2">
                {s.icon}
              </div>
              <p className="text-[11px] text-gray-400 mb-0.5">{s.label}</p>
              <p className="text-lg font-medium text-[#7A3500]">{s.value}</p>
            </motion.div>
          ))}
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="text-[26px] font-medium text-[#7A3500] text-center tracking-tight leading-snug mb-2"
        >
          Manage insurance,<br />assign tasks, move fast.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="text-[13px] text-[#C45E00] text-center leading-relaxed mb-8 opacity-80"
        >
          A single portal for your team to handle<br />
          policies, claims, and client task assignments.
        </motion.p>

        <AnimatePresence>
          {showButton && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center gap-2"
            >
              <motion.button
                whileHover={{ scale: 1.03, backgroundColor: "#cf5808" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate("/login")}
                className="bg-[#E8650A] text-white px-10 py-3 rounded-xl text-[15px] font-medium w-full max-w-[240px]"
              >
                Sign in to your portal →
              </motion.button>
              <p className="text-[11px] text-[#C45E00] opacity-60">Authorised staff only</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Product lineup ── */}
      <section id="products" className="px-6 py-16 max-w-5xl mx-auto w-full">
        <p className="text-[11px] font-medium text-[#C45E00] tracking-widest uppercase mb-2">
          Product lines
        </p>
        <h2 className="text-[22px] font-medium text-[#7A3500] tracking-tight mb-8 max-w-md">
          Six ways we cover you.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PRODUCTS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="bg-white border border-[#ffe0c2] rounded-xl p-5 hover:border-[#E8650A] transition-colors"
            >
              <div className="w-9 h-9 bg-[#FFF3E8] rounded-lg flex items-center justify-center mb-3">
                {p.icon}
              </div>
              <p className="text-[14px] font-medium text-[#7A3500] mb-1">{p.name}</p>
              <p className="text-[12px] text-gray-500 leading-relaxed">{p.copy}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Agent network ── */}
      <section id="agents" className="px-6 py-16 bg-[#FFF3E8]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[11px] font-medium text-[#C45E00] tracking-widest uppercase mb-2">
              Agent network
            </p>
            <h2 className="text-[22px] font-medium text-[#7A3500] tracking-tight mb-3">
              Sell Tangerine cover, anywhere in Nigeria.
            </h2>
            <p className="text-[13px] text-gray-500 leading-relaxed mb-6 max-w-sm">
              Registered agents and productivity managers get a dashboard to onboard
              customers, issue policies, and track commissions in real time.
            </p>
            <button
              onClick={() => navigate("/login")}
              className="bg-[#7A3500] text-white text-[13px] font-medium px-5 py-2.5 rounded-xl hover:bg-[#5f2900] transition-colors"
            >
              Register as an agent
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white border border-[#ffe0c2] rounded-xl p-4">
              <p className="text-[11px] text-gray-400 mb-1">Active agents</p>
              <p className="text-[20px] font-medium text-[#7A3500]">1,200+</p>
            </div>
            <div className="bg-white border border-[#ffe0c2] rounded-xl p-4">
              <p className="text-[11px] text-gray-400 mb-1">Bonus tier</p>
              <p className="text-[20px] font-medium text-[#7A3500]">Top 5%</p>
            </div>
            <div className="col-span-2 bg-white border border-[#ffe0c2] rounded-xl p-4">
              <p className="text-[11px] text-gray-400 mb-1">Coverage</p>
              <p className="text-[20px] font-medium text-[#7A3500]">36 states + FCT</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Community / blood drive ── */}
      <section id="community" className="px-6 py-14">
        <div className="max-w-5xl mx-auto bg-[#7A3500] rounded-2xl px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-md">
            <p className="text-[11px] font-medium text-[#ffb877] tracking-widest uppercase mb-2">
              Community drive
            </p>
            <h2 className="text-[20px] font-medium text-white tracking-tight mb-2">
              Beyond policies: our blood donation campaign.
            </h2>
            <p className="text-[13px] text-white/70 leading-relaxed">
              We run regular blood drives with our agent network and partners —
              protecting people goes further than paper.
            </p>
          </div>
          <button className="shrink-0 bg-[#E8650A] text-white text-[13px] font-medium px-5 py-2.5 rounded-xl hover:bg-[#cf5808] transition-colors">
            Join the drive
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="px-6 py-8 border-t border-[#ffe0c2] mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#E8650A]" />
            <span className="text-[#7A3500] font-medium">Tangerine General</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a href="#products" className="hover:text-[#7A3500]">Products</a>
            <a href="#agents" className="hover:text-[#7A3500]">Agents</a>
            <a href="#community" className="hover:text-[#7A3500]">Community</a>
          </div>
          <span>© {new Date().getFullYear()} Tangerine General Insurance</span>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
