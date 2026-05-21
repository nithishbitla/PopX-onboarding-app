import React from "react";
import "./WelcomePage.css";

/**
 * WelcomePage
 * First screen of the app. Content anchored to the bottom.
 * Two CTAs: "Create Account" and "Already Registered? Login".
 */
function WelcomePage({ navigate }) {
  return (
    <div className="page welcome-page">
      {/* Push content to the bottom */}
      <div className="welcome-page__spacer" aria-hidden="true" />

      <div className="welcome-page__content">
        <h1 className="welcome-page__title">Welcome to PopX</h1>
        <p className="welcome-page__description">
          Lorem ipsum dolor sit amet consectetur adipisicing elit
        </p>

        <div className="welcome-page__actions">
          <button
            className="btn btn-primary"
            onClick={() => navigate("create-account")}
          >
            Create Account
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => navigate("login")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default WelcomePage;
