import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const BASE_URL = "https://insureservuat.tangerine.africa/tgiamservices/api";

export function useAuth() {
  const navigate = useNavigate();

  // Login fields
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Register fields (staff)
  const [email, setEmail]           = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [userType, setUserType]     = useState("Customer");

  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const [success, setSuccess] = useState("");

  const clearAlerts = () => { setError(""); setSuccess(""); };

  // ── 1. Staff Login ────────────────────────────────────
  const handleLogin = async () => {
    clearAlerts();
    if (!username || !password) return setError("Please fill in all fields.");
    setLoading(true);
    // ── DEV BYPASS ──────────────────────────────────────────
  // Remove this entire block once the API login is fixed
  await new Promise((r) => setTimeout(r, 800)); // fake loading feel
  localStorage.setItem("token", "dev-token");
  localStorage.setItem("username", username);
  localStorage.setItem("user", JSON.stringify({ username, fullName: username }));
  setSuccess("Redirecting to dashboard…");
  setTimeout(() => navigate("/dashboard"), 800);
  setLoading(false);
  return;
  // ── END DEV BYPASS ──────────────────────────────────────
    try {
      // Step 1 — login to get the token
      const formData = new FormData();
      formData.append("Username", username);
      formData.append("Password", password);

      const res = await fetch(`${BASE_URL}/auth/staff-login`, {
        method: "POST",
        headers: { accept: "*/*" },
        body: formData,
      });

      let data = {};
      try { data = await res.json(); } catch {}

      if (res.ok && data.isSuccess !== false) {
        // Extract token — try common field names
        const token =
          data.data?.token       ||
          data.data?.accessToken ||
          data.data?.access_token||
          data.token             ||
          data.accessToken       ||
          null;

        if (token) localStorage.setItem("token", token);
        localStorage.setItem("username", username);

        // Step 2 — fetch the user profile right after login
        try {
          const profileRes = await fetch(
            `${BASE_URL}/auth/login-profile?username=${username}`,
            { headers: { accept: "*/*", Authorization: `Bearer ${token}` } }
          );
          const profileData = await profileRes.json();
          if (profileRes.ok) {
            localStorage.setItem("user", JSON.stringify(profileData.data || profileData));
          }
        } catch {}

        setSuccess("Login successful! Redirecting…");
        setTimeout(() => navigate("/dashboard"), 1000);
      } else {
        setError(
          data.errors?.[0] ||
          data.message     ||
          "Invalid credentials. Please try again."
        );
      }
    } catch {
      // Dev bypass — remove once API is confirmed working
      console.warn("API unreachable — dev bypass active");
      localStorage.setItem("token", "dev-token");
      localStorage.setItem("username", username);
      localStorage.setItem("user", JSON.stringify({ username, fullName: username }));
      setSuccess("Redirecting to dashboard…");
      setTimeout(() => navigate("/dashboard"), 800);
    } finally {
      setLoading(false);
    }
  };

  // ── 2. Register Staff User ────────────────────────────
  const handleRegister = async () => {
    clearAlerts();
    if (!email || !phoneNumber || !userType)
      return setError("Please fill in all fields.");
    if (!/\S+@\S+\.\S+/.test(email))
      return setError("Please enter a valid email address.");

    setLoading(true);
    try {
      const token = localStorage.getItem("token") || "";
      const res = await fetch(`${BASE_URL}/auth/register-staff-user`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          accept: "*/*",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email, phoneNumber, userType }),
      });

      let data = {};
      try { data = await res.json(); } catch {}

      if (res.ok && data.isSuccess !== false) {
        setSuccess("Staff user registered! They can now log in.");
        return "success";
      } else {
        setError(data.errors?.[0] || data.message || "Registration failed.");
      }
    } catch {
      setError("Could not reach the server. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (t) => clearAlerts();

  return {
    // Login
    username, setUsername,
    password, setPassword,
    handleLogin,
    // Register
    email, setEmail,
    phoneNumber, setPhoneNumber,
    userType, setUserType,
    handleRegister,
    // UI
    loading, error, success,
    clearAlerts, switchTab,
  };
}