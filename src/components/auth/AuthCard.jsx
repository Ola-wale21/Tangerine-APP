import { motion } from "framer-motion";

export function AuthCard({ children }) {
  return (
    <div className="min-h-screen bg-[#FFF8F3] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white border border-[#ffe0c2] rounded-2xl p-8 w-full max-w-sm"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 mb-7">
          <img src="/logo1.svg" alt="Tangerine logo" className="h-8 w-auto" />
        </div>

        {children}
      </motion.div>
    </div>
  );
}