import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useAuth } from "../hooks/useAuth";
import { AuthCard } from "../components/auth/AuthCard";
import { TabSwitcher } from "../components/auth/TabSwitcher";
import { AlertMessage } from "../components/auth/AlertMessage";
import { LoginForm } from "../components/auth/LoginForm";
import { RegisterForm } from "../components/auth/RegisterForm";

function Login() {
  const [tab, setTab] = useState("login");
  const auth = useAuth();

  const switchTab = (t) => {
    setTab(t);
    auth.clearAlerts();
  };

  const handleRegister = async () => {
    const result = await auth.handleRegister();
    if (result === "success") switchTab("login");
  };

  return (
    <AuthCard>
      <TabSwitcher activeTab={tab} onSwitch={switchTab} />

      <AlertMessage type="error"   message={auth.error}   />
      <AlertMessage type="success" message={auth.success} />

      <AnimatePresence mode="wait">
        {tab === "login" ? (
          <LoginForm
            username={auth.username} setUsername={auth.setUsername}
            password={auth.password} setPassword={auth.setPassword}
            loading={auth.loading}
            onSubmit={auth.handleLogin}
          />
        ) : (
          <RegisterForm
            email={auth.email}             setEmail={auth.setEmail}
            phoneNumber={auth.phoneNumber} setPhoneNumber={auth.setPhoneNumber}
            userType={auth.userType}       setUserType={auth.setUserType}
            loading={auth.loading}
            onSubmit={handleRegister}
            onSwitchToLogin={() => switchTab("login")}
          />
        )}
      </AnimatePresence>
    </AuthCard>
  );
}

export default Login;