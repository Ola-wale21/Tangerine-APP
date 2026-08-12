import { useState, useEffect } from "react";
import { BASE_URL } from "./useAuth";

export function useAgents() {
  const token    = localStorage.getItem("token") || "";
  const userId   = localStorage.getItem("username") || "admin";

  const headers = {
    accept: "*/*",
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const [agents, setAgents]   = useState([]);
  const [pms, setPMs]         = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast]     = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  useEffect(() => {
    Promise.all([fetchAgents(), fetchPMs()])
      .finally(() => setLoading(false));
  }, []);

  // ── GET all agents ─────────────────────────────────────
  const fetchAgents = async () => {
    try {
      const res  = await fetch(`${BASE_URL}/agent/get-all-agents`, { headers });
      const data = await res.json();
      setAgents(data.data || data || []);
    } catch {
      setAgents([
        { agentId: "ag1", agentName: "Emeka Obi",    agencyCode: "TNG-001", companyName: "Obi & Sons",     licenseType: "Individual", email: "emeka@obi.com",   phoneNumber: "+2348012345678", city: "Lagos", region: "SW", isActive: true,  commissionRate: "5%" },
        { agentId: "ag2", agentName: "Ngozi Adaeze", agencyCode: "TNG-002", companyName: "Adaeze Brokers", licenseType: "Corporate",  email: "ngozi@adaeze.com",phoneNumber: "+2348023456789", city: "Abuja", region: "NC", isActive: true,  commissionRate: "7%" },
        { agentId: "ag3", agentName: "Chukwuma Eze", agencyCode: "TNG-003", companyName: "Eze Insurance",  licenseType: "Individual", email: "chukwuma@eze.com",phoneNumber: "+2348034567890", city: "Enugu", region: "SE", isActive: false, commissionRate: "4%" },
      ]);
    }
  };

  // ── GET all productivity managers ──────────────────────
  const fetchPMs = async () => {
    try {
      const res  = await fetch(`${BASE_URL}/agent/get-all-productivity-managers`, { headers });
      const data = await res.json();
      setPMs(data.data || data || []);
    } catch {
      setPMs([
        { productivityManagerId: "pm1", firstName: "Bola",  lastName: "Tinubu", pmCode: "PM-001", email: "bola@tng.com",  phone: "+2348045678901", city: "Lagos", commissionRate: "3%",   aegisAgentId: "ag1", isActive: true },
        { productivityManagerId: "pm2", firstName: "Amina", lastName: "Garba",  pmCode: "PM-002", email: "amina@tng.com", phone: "+2348056789012", city: "Kano",  commissionRate: "3.5%", aegisAgentId: "ag2", isActive: true },
      ]);
    }
  };

  // ── POST add agent ─────────────────────────────────────
  const addAgent = async (body) => {
    try {
      const res  = await fetch(`${BASE_URL}/agent/add-agent`, {
        method: "POST", headers,
        body: JSON.stringify({ ...body, createdByUserId: userId }),
      });
      const data = await res.json();
      if (res.ok) { await fetchAgents(); showToast("Agent added successfully"); return true; }
      showToast(data.message || "Failed to add agent"); return false;
    } catch {
      setAgents((prev) => [...prev, { ...body, agentId: "ag" + Date.now(), isActive: true }]);
      showToast("Agent added (dev mode)"); return true;
    }
  };

  // ── PATCH update agent ─────────────────────────────────
  const updateAgent = async (body) => {
    try {
      const res = await fetch(`${BASE_URL}/agent/update-agent`, {
        method: "PATCH", headers, body: JSON.stringify(body),
      });
      if (res.ok) { await fetchAgents(); showToast("Agent updated"); return true; }
      showToast("Update failed"); return false;
    } catch {
      setAgents((prev) => prev.map((a) => a.agentId === body.agentId ? { ...a, ...body } : a));
      showToast("Agent updated (dev mode)"); return true;
    }
  };

  // ── PATCH deactivate agent ─────────────────────────────
  const deactivateAgent = async (agentId, name) => {
    try { await fetch(`${BASE_URL}/agent/deactivate-agent?agentId=${agentId}`, { method: "PATCH", headers }); } catch {}
    setAgents((prev) => prev.map((a) => a.agentId === agentId ? { ...a, isActive: false } : a));
    showToast(`${name} deactivated`);
  };

  // ── PATCH activate agent ───────────────────────────────
  const activateAgent = async (agentId, name) => {
    try { await fetch(`${BASE_URL}/agent/activate-agent?agentId=${agentId}`, { method: "PATCH", headers }); } catch {}
    setAgents((prev) => prev.map((a) => a.agentId === agentId ? { ...a, isActive: true } : a));
    showToast(`${name} activated`);
  };

  // ── POST add productivity manager ──────────────────────
  const addPM = async (body) => {
    try {
      const res  = await fetch(`${BASE_URL}/agent/add-productivity-manager`, {
        method: "POST", headers,
        body: JSON.stringify({ ...body, createdByUserId: userId }),
      });
      const data = await res.json();
      if (res.ok) { await fetchPMs(); showToast("PM added successfully"); return true; }
      showToast(data.message || "Failed to add PM"); return false;
    } catch {
      setPMs((prev) => [...prev, { ...body, productivityManagerId: "pm" + Date.now(), isActive: true }]);
      showToast("PM added (dev mode)"); return true;
    }
  };

  // ── PATCH update PM ────────────────────────────────────
  const updatePM = async (body) => {
    try {
      const res = await fetch(`${BASE_URL}/agent/update-productivity-manager`, {
        method: "PATCH", headers, body: JSON.stringify(body),
      });
      if (res.ok) { await fetchPMs(); showToast("PM updated"); return true; }
      showToast("Update failed"); return false;
    } catch {
      setPMs((prev) => prev.map((p) => p.productivityManagerId === body.productivityManagerId ? { ...p, ...body } : p));
      showToast("PM updated (dev mode)"); return true;
    }
  };

  // ── PATCH deactivate PM ────────────────────────────────
  const deactivatePM = async (pmId, name) => {
    try { await fetch(`${BASE_URL}/agent/deactivate-productivity-manager?pmId=${pmId}`, { method: "PATCH", headers }); } catch {}
    setPMs((prev) => prev.map((p) => p.productivityManagerId === pmId ? { ...p, isActive: false } : p));
    showToast(`${name} deactivated`);
  };

  // ── PATCH activate PM ──────────────────────────────────
  const activatePM = async (pmId, name) => {
    try { await fetch(`${BASE_URL}/agent/activate-productivity-manager?pmId=${pmId}`, { method: "PATCH", headers }); } catch {}
    setPMs((prev) => prev.map((p) => p.productivityManagerId === pmId ? { ...p, isActive: true } : p));
    showToast(`${name} activated`);
  };

  // ── POST change agent of PM ────────────────────────────
  const changeAgentOfPM = async (pmId, oldAgentId, newAgentId) => {
    const body = {
      productivityManagerId: pmId,
      aegisUserId: userId,
      oldAegisAgentId: oldAgentId,
      newAegisAgentId: newAgentId,
    };
    try {
      const res = await fetch(`${BASE_URL}/agent/change-agent-of-productivity-manager`, {
        method: "POST", headers, body: JSON.stringify(body),
      });
      if (res.ok) { await fetchPMs(); showToast("Agent changed successfully"); return true; }
      showToast("Change failed"); return false;
    } catch {
      setPMs((prev) => prev.map((p) => p.productivityManagerId === pmId ? { ...p, aegisAgentId: newAgentId } : p));
      showToast("Agent changed (dev mode)"); return true;
    }
  };

  return {
    agents, pms, loading, toast,
    fetchAgents, fetchPMs,
    addAgent, updateAgent, activateAgent, deactivateAgent,
    addPM, updatePM, activatePM, deactivatePM, changeAgentOfPM,
  };
}