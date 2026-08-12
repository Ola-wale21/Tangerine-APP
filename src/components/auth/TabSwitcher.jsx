export function TabSwitcher({ activeTab, onSwitch }) {
  return (
    <div className="grid grid-cols-2 bg-[#FFF3E8] rounded-xl p-1 mb-6">
      {["login", "register"].map((t) => (
        <button
          key={t}
          onClick={() => onSwitch(t)}
          className={`py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeTab === t ? "bg-[#E8650A] text-white" : "text-[#C45E00]"
          }`}
        >
          {t === "login" ? "Sign in" : "Register"}
        </button>
      ))}
    </div>
  );
}