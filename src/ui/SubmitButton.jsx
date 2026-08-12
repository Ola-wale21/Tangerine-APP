import { motion } from "framer-motion";

export function SubmitButton({ onClick, loading, children }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, backgroundColor: "#cf5808" }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={loading}
      className="w-full bg-[#E8650A] text-white py-3 rounded-xl text-[15px] font-medium disabled:opacity-60"
    >
      {loading ? (
        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin mx-auto" />
      ) : children}
    </motion.button>
  );
}