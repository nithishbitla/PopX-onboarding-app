import React, { useState } from "react";
import WelcomePage from "./pages/WelcomePage";
import CreateAccountPage from "./pages/CreateAccountPage";
import LoginPage from "./pages/LoginPage";
import AccountSettingsPage from "./pages/AccountSettingsPage";

/**
 * App
 * Root component. Owns navigation state and passes a `navigate` helper
 * down to each page. No external router dependency needed for 4 screens.
 */
function App() {
  // Current screen identifier
  const [currentPage, setCurrentPage] = useState("welcome");

  // Data saved after successful sign-up or login
  const [userData, setUserData] = useState(null);

  /**
   * navigate(page, data?)
   * Switch the active screen. Optionally persist user data.
   */
  const navigate = (page, data = null) => {
    if (data) setUserData(data);
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "welcome":
        return <WelcomePage navigate={navigate} />;
      case "create-account":
        return <CreateAccountPage navigate={navigate} />;
      case "login":
        return <LoginPage navigate={navigate} />;
      case "account-settings":
        return <AccountSettingsPage userData={userData} navigate={navigate} />;
      default:
        return <WelcomePage navigate={navigate} />;
    }
  };

  return <div className="phone-frame">{renderPage()}</div>;
}

export default App;
