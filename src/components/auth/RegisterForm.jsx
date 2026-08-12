import { Field } from "../../ui/Field";
import { SubmitButton } from "../../ui/SubmitButton";
import { motion } from "framer-motion";

export function RegisterForm({
  email, setEmail,
  phoneNumber, setPhoneNumber,
  userType, setUserType,
  loading, onSubmit, onSwitchToLogin,
}) {
  return (
    <motion.div
      key="register"
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.25 }}
    >
      <Field label="Email address">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="staff@tangerine.africa"
          className="w-full border border-[#ffe0c2] rounded-xl px-3.5 py-2.5 text-sm text-[#7A3500] bg-[#FFFAF7] placeholder-[#ddb99a] outline-none focus:border-[#E8650A] transition-colors"
        />
      </Field>

      <Field label="Phone number">
        <input
          type="tel"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="+234 800 000 0000"
          className="w-full border border-[#ffe0c2] rounded-xl px-3.5 py-2.5 text-sm text-[#7A3500] bg-[#FFFAF7] placeholder-[#ddb99a] outline-none focus:border-[#E8650A] transition-colors"
        />
      </Field>

      <Field label="User type">
        <select
          value={userType}
          onChange={(e) => setUserType(e.target.value)}
          className="w-full border border-[#ffe0c2] rounded-xl px-3.5 py-2.5 text-sm text-[#7A3500] bg-[#FFFAF7] outline-none focus:border-[#E8650A] transition-colors"
        >
          <option value="Customer">Customer</option>
          <option value="Staff">Staff</option>
          <option value="Admin">Admin</option>
        </select>
      </Field>

      <SubmitButton onClick={onSubmit} loading={loading}>
        Register staff user
      </SubmitButton>

      <p className="text-xs text-center text-[#C45E00] mt-3">
        Already have an account?{" "}
        <button
          onClick={onSwitchToLogin}
          className="font-medium text-[#E8650A]"
        >
          Sign in
        </button>
      </p>
    </motion.div>
  );
}