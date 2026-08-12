import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "./useAuth";

function genKey() {
  return "tng_live_" + Math.random().toString(36).slice(2, 14);
}

export function useDashboard() {
  const navigate  = useNavigate();
  const token     = localStorage.getItem("token")   || "";
  const username  = localStorage.getItem("username") || "";

  const [users, setUsers]         = useState([]);
  const [roles, setRoles]         = useState([]);
  const [profile, setProfile]     = useState(null);
  const [loading, setLoading]     = useState(true);
  const [toast, setToast]         = useState("");
  const [visibleKeys, setVisibleKeys] = useState({});

  const authHeaders = {
    accept: "*/*",
    Authorization: `Bearer ${token}`,
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  // ── On mount: load profile + roles ───────────────────
  useEffect(() => {
    if (!token) return navigate("/login");
    Promise.all([fetchProfile(), fetchRoles(), fetchUsers()])
      .finally(() => setLoading(false));
  }, []);

  // ── GET /auth/login-profile ───────────────────────────
  const fetchProfile = async () => {
    try {
      const res = await fetch(
        `${BASE_URL}/auth/login-profile?username=${username}`,
        { headers: authHeaders }
      );
      if (res.status === 401) return navigate("/login");
      const data = await res.json();
      setProfile(data.data || data);
    } catch {}
  };

  // ── GET /auth/get-all-roles ───────────────────────────
  const fetchRoles = async () => {
    try {
      const res = await fetch(`${BASE_URL}/auth/get-all-roles`, {
        headers: authHeaders,
      });
      if (res.status === 401) return navigate("/login");
      const data = await res.json();
      // Roles may come back as array of strings or array of objects
      const roleList = data.data || data || [];
      setRoles(Array.isArray(roleList) ? roleList : []);
    } catch {}
  };

  // ── GET users (using login-profile per user as fallback) ──
  const fetchUsers = async () => {
    try {
      const res = await fetch(`${BASE_URL}/auth/user-profile`, {
        headers: authHeaders,
      });
      if (res.ok) {
        const data = await res.json();
        const userList = data.data || data || [];
        setUsers(Array.isArray(userList) ? userList : [userList]);
      }
    } catch {
      // Fallback mock users for development
      setUsers([
        { id: 1, fullName: "Amaka Okonkwo", username: "amaka.o", email: "amaka@tangerine.africa", role: "admin", apiAccess: true,  apiKey: "tng_live_aK9xR2" },
        { id: 2, fullName: "Chidi Eze",     username: "chidi.e", email: "chidi@tangerine.africa", role: "user",  apiAccess: false, apiKey: "" },
        { id: 3, fullName: "Fatima Bello",  username: "fatima.b",email: "fatima@tangerine.africa",role: "user",  apiAccess: true,  apiKey: "tng_live_bQ3nW8" },
        { id: 4, fullName: "Seun Adeyemi",  username: "seun.a",  email: "seun@tangerine.africa",  role: "admin", apiAccess: true,  apiKey: "tng_live_cR6tE0" },
        { id: 5, fullName: "Kemi Lawal",    username: "kemi.l",  email: "kemi@tangerine.africa",  role: "user",  apiAccess: false, apiKey: "" },
      ]);
    }
  };

  // ── Assign role to user ───────────────────────────────
  const assignRole = async (userId, roleName) => {
    try {
      const res = await fetch(`${BASE_URL}/auth/assign-role`, {
        method: "POST",
        headers: { ...authHeaders, "Content-Type": "application/json" },
        body: JSON.stringify({ userId, roleName }),
      });
      const data = await res.json();
      if (res.ok) {
        setUsers((prev) =>
          prev.map((u) => u.id === userId ? { ...u, role: roleName } : u)
        );
        showToast(`Role "${roleName}" assigned successfully`);
      } else {
        showToast(data.message || "Failed to assign role");
      }
    } catch {
      // Optimistic update for dev
      setUsers((prev) =>
        prev.map((u) => u.id === userId ? { ...u, role: roleName } : u)
      );
      showToast(`Role "${roleName}" assigned (dev mode)`);
    }
  };

  // ── Make admin ────────────────────────────────────────
  const makeAdmin = async (userId) => {
    const user = users.find((u) => u.id === userId);
    await assignRole(userId, "admin");
    showToast(`${user?.fullName} is now an Admin`);
  };

  // ── Remove admin ──────────────────────────────────────
  const removeAdmin = async (userId) => {
    const user = users.find((u) => u.id === userId);
    await assignRole(userId, "user");
    showToast(`Admin rights removed from ${user?.fullName}`);
  };

  // ── Grant API access ──────────────────────────────────
  const grantApi = async (userId) => {
    const user = users.find((u) => u.id === userId);
    const newKey = genKey();
    try {
      await fetch(`${BASE_URL}/auth/grant-api-access`, {
        method: "POST",
        headers: { ...authHeaders, "Content-Type": "application/json" },
        body: JSON.stringify({ userId, apiKey: newKey }),
      });
    } catch {}
    setUsers((prev) =>
      prev.map((u) => u.id === userId ? { ...u, apiAccess: true, apiKey: newKey } : u)
    );
    showToast(`API access granted to ${user?.fullName}`);
  };

  // ── Revoke API access ─────────────────────────────────
  const revokeApi = async (userId) => {
    const user = users.find((u) => u.id === userId);
    try {
      await fetch(`${BASE_URL}/auth/revoke-api-access`, {
        method: "POST",
        headers: { ...authHeaders, "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
    } catch {}
    setUsers((prev) =>
      prev.map((u) => u.id === userId ? { ...u, apiAccess: false, apiKey: "" } : u)
    );
    showToast(`API access revoked from ${user?.fullName}`);
  };

  // ── Toggle API key visibility ─────────────────────────
  const toggleKey = (id) =>
    setVisibleKeys((prev) => ({ ...prev, [id]: !prev[id] }));

  // ── Sign out ──────────────────────────────────────────
  const signOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return {
    users, setUsers,
    roles,
    profile,
    loading,
    toast,
    visibleKeys,
    assignRole,
    makeAdmin,
    removeAdmin,
    grantApi,
    revokeApi,
    toggleKey,
    signOut,
    showToast,
  };
}