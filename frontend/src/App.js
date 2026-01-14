import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import LoginPage from "./components/LoginPage";
import Header from "./components/Header";
import TransactionsPage from "./components/TransactionsPage";
import AnalyticsPage from "./components/AnalyticsPage";
import AuditLogsPage from "./components/AuditLogsPage";
import ReportsPage from "./components/ReportsPage";

import { getUserRole } from "./components/jwt";

function App() {
  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const role = getUserRole(); //  RBAC source

  const handleLogout = () => {
    localStorage.clear();
    setLoggedIn(false);
  };

  if (!loggedIn) {
    return <LoginPage onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <>
      <Header role={role} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<TransactionsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/audit-logs" element={<AuditLogsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
      </Routes>
    </>
  );
}

export default App;
