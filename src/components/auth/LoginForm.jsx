import { Field } from "../../ui/Field";
import { SubmitButton } from "../../ui/SubmitButton";
import { motion } from "framer-motion";

export function LoginForm({ username, setUsername, password, setPassword, loading, onSubmit }) {
  return (
    <motion.div
      key="login"
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 12 }}
      transition={{ duration: 0.25 }}
    >
      <Field label="Username">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSubmit()}
          placeholder="Enter your username"
          className="w-full border border-[#ffe0c2] rounded-xl px-3.5 py-2.5 text-sm text-[#7A3500] bg-[#FFFAF7] placeholder-[#ddb99a] outline-none focus:border-[#E8650A] transition-colors"
        />
      </Field>

      <Field label="Password">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSubmit()}
          placeholder="••••••••"
          className="w-full border border-[#ffe0c2] rounded-xl px-3.5 py-2.5 text-sm text-[#7A3500] bg-[#FFFAF7] placeholder-[#ddb99a] outline-none focus:border-[#E8650A] transition-colors"
        />
      </Field>

      <div className="text-right mb-4">
        <a href="#" className="text-xs text-[#E8650A]">Forgot password?</a>
      </div>

      <SubmitButton onClick={onSubmit} loading={loading}>
        Sign in to portal
      </SubmitButton>

      <p className="text-xs text-center text-[#C45E00] opacity-60 mt-3">
        Authorised staff only
      </p>
    </motion.div>
  );
}