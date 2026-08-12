import { motion } from "framer-motion";

export function AlertMessage({ type, message }) {
  if (!message) return null; // renders nothing if message is empty

  const styles = {
    error:   "bg-[#fff3f3] border border-[#f09595] text-[#A32D2D]",
    success: "bg-[#EAF3DE] border border-[#97C459] text-[#3B6D11]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`text-xs px-3 py-2.5 rounded-lg mb-4 ${styles[type]}`}
    >
      {message}
    </motion.div>
  );
}