import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDashboard } from "../hooks/useDashboard";

const NAV_LINKS = ["Dashboard", "Users", "Claims", "Policies", "Reports"];

function initials(name = "") {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [filter, setFilter]       = useState("all");
  const [search, setSearch]       = useState("all");

  const {
    users, roles, profile, loading,
    toast, visibleKeys,
    makeAdmin, removeAdmin,
    grantApi, revokeApi,
    toggleKey, signOut, assignRole,
  } = useDashboard();

  const filtered = users.filter((u) => {
    const matchFilter =
      filter === "all"   ||
      (filter === "admin" && u.role === "admin") ||
      (filter === "user"  && u.role === "user")  ||
      (filter === "api"   && u.apiAccess);
    const matchSearch =
      !search ||
      search === "all" ||
      u.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const adminCount = users.filter((u) => u.role === "admin").length;
  const apiCount   = users.filter((u) => u.apiAccess).length;

  return (
    <div className="min-h-screen bg-[#FFF8F3] flex flex-col">

      {/* Navbar */}
      <nav className="bg-[#7A3500] px-6 flex items-center justify-between h-14 sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#E8650A] rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path d="M10 2L13 8H17L14 12L15.5 18L10 15L4.5 18L6 12L3 8H7L10 2Z" fill="white" />
            </svg>
          </div>
          <span className="text-white font-medium text-[14px]">Tangerine</span>
          <span className="text-white/50 text-[10px] tracking-widest uppercase ml-1">Insurance</span>
        </div>

        <div className="flex gap-1">
          {NAV_LINKS.map((link) => (
            <button key={link} onClick={() => setActiveNav(link)}
              className={`px-3 py-1.5 rounded-lg text-[13px] transition-all ${
                activeNav === link ? "bg-white/15 text-white" : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {link}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-white/60 text-[12px]">
            {profile?.fullName || profile?.username || "Admin"}
          </span>
          <div className="w-8 h-8 bg-[#E8650A] rounded-full flex items-center justify-center text-white text-[11px] font-medium">
            {initials(profile?.fullName || "SA")}
          </div>
          <button onClick={signOut}
            className="text-white/50 hover:text-white text-[12px] ml-2 transition-colors">
            Sign out
          </button>
        </div>
      </nav>

      <div className="flex-1 px-6 py-6 max-w-6xl mx-auto w-full">

        {/* Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="fixed top-16 right-6 bg-[#7A3500] text-white text-[13px] px-4 py-2.5 rounded-xl z-50"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stat cards */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {[
            { label: "Total users",     value: users.length, sub: "registered accounts" },
            { label: "Admins",          value: adminCount,   sub: "with full access" },
            { label: "API keys issued", value: apiCount,     sub: "active keys" },
            { label: "Roles available", value: roles.length, sub: "from API" },
          ].map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white border border-[#ffe0c2] rounded-xl p-4"
            >
              <p className="text-[11px] text-[#C45E00] mb-1 opacity-80">{s.label}</p>
              <p className="text-[22px] font-medium text-[#7A3500]">{s.value}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{s.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-[14px] font-medium text-[#7A3500]">User management</span>
            <div className="flex gap-1.5">
              {["all", "admin", "user", "api"].map((f) => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`text-[11px] font-medium px-3 py-1 rounded-full border transition-all ${
                    filter === f
                      ? "bg-[#E8650A] text-white border-[#E8650A]"
                      : "bg-white text-[#C45E00] border-[#ffe0c2] hover:border-[#E8650A]"
                  }`}
                >
                  {f === "all" ? "All" : f === "admin" ? "Admins" : f === "user" ? "Users" : "API access"}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white border border-[#ffe0c2] rounded-lg px-3 py-1.5">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <circle cx="5.5" cy="5.5" r="4.5" stroke="#C45E00" strokeWidth="1.2" />
              <path d="M9 9l2.5 2.5" stroke="#C45E00" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            <input value={search === "all" ? "" : search}
              onChange={(e) => setSearch(e.target.value || "all")}
              placeholder="Search users…"
              className="outline-none bg-transparent text-[13px] text-[#7A3500] placeholder-[#ddb99a] w-40"
            />
          </div>
        </div>

        {/* User grid */}
        {loading ? (
          <div className="text-center text-[#C45E00] py-16 text-sm">Loading users…</div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {filtered.map((u, i) => (
              <motion.div key={u.id}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-white border border-[#ffe0c2] rounded-xl p-4 hover:border-[#E8650A] transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#FFF3E8] flex items-center justify-center text-[13px] font-medium text-[#E8650A] flex-shrink-0">
                    {initials(u.fullName || u.username)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-[#7A3500] truncate">{u.fullName || u.username}</p>
                    <p className="text-[11px] text-gray-400 truncate">{u.email}</p>
                  </div>
                </div>

                <div className="flex gap-1.5 mb-3 flex-wrap">
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    u.role === "admin" ? "bg-[#FFF3E8] text-[#C45E00]" : "bg-gray-100 text-gray-500"
                  }`}>
                    {u.role === "admin" ? "Admin" : "User"}
                  </span>
                  {u.apiAccess && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#EAF3DE] text-[#3B6D11]">
                      API access
                    </span>
                  )}
                </div>

                <div className="h-px bg-[#ffe0c2] mb-3" />

                {/* Role dropdown — populated from real API */}
                {roles.length > 0 && (
                  <div className="mb-2">
                    <select
                      onChange={(e) => e.target.value && assignRole(u.id, e.target.value)}
                      defaultValue=""
                      className="w-full text-[11px] border border-[#ffe0c2] rounded-lg px-2 py-1.5 text-[#C45E00] bg-[#FFFAF7] outline-none"
                    >
                      <option value="" disabled>Assign role…</option>
                      {roles.map((r) => (
                        <option key={r.id || r} value={r.name || r}>
                          {r.name || r}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {u.role !== "admin" ? (
                    <button onClick={() => makeAdmin(u.id)}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-lg border border-[#ffe0c2] bg-[#FFFAF7] text-[#C45E00] hover:bg-[#E8650A] hover:text-white hover:border-[#E8650A] transition-all">
                      Make admin
                    </button>
                  ) : (
                    <button onClick={() => removeAdmin(u.id)}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-lg border border-[#f09595] bg-white text-[#A32D2D] hover:bg-[#E24B4A] hover:text-white transition-all">
                      Remove admin
                    </button>
                  )}

                  {!u.apiAccess ? (
                    <button onClick={() => grantApi(u.id)}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-lg border border-[#97C459] bg-white text-[#3B6D11] hover:bg-[#639922] hover:text-white transition-all">
                      Grant API
                    </button>
                  ) : (
                    <>
                      <button onClick={() => toggleKey(u.id)}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg border border-[#ffe0c2] bg-[#FFFAF7] text-[#C45E00] hover:bg-[#E8650A] hover:text-white transition-all">
                        {visibleKeys[u.id] ? "Hide key" : "View key"}
                      </button>
                      <button onClick={() => revokeApi(u.id)}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg border border-[#f09595] bg-white text-[#A32D2D] hover:bg-[#E24B4A] hover:text-white transition-all">
                        Revoke API
                      </button>
                    </>
                  )}
                </div>

                <AnimatePresence>
                  {visibleKeys[u.id] && u.apiKey && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 bg-[#FFF3E8] border border-[#ffe0c2] rounded-lg px-3 py-2 font-mono text-[10px] text-[#7A3500] break-all"
                    >
                      {u.apiKey}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}