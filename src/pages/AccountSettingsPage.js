import React from "react";
import "./AccountSettingsPage.css";
import CameraIcon from "../components/CameraIcon";

/**
 * AccountSettingsPage
 * Profile overview screen. Displays the user's avatar, name, email,
 * and a bio paragraph. Avatar edit button uses a custom SVG icon.
 */
function AccountSettingsPage({ userData }) {
  const displayName = userData?.fullName || "Marry Doe";
  const displayEmail = userData?.emailAddress || "Marry@Gmail.com";

  return (
    <div className="page settings-page">
      {/* ── Header ── */}
      <header className="settings-page__header">
        <h2 className="settings-page__heading">Account Settings</h2>
      </header>

      {/* ── Profile Card ── */}
      <section className="settings-page__profile" aria-label="User profile">
        <div className="profile__row">
          {/* Avatar with edit button */}
          <div className="profile__avatar-wrap">
            <img
              className="profile__avatar"
              src="https://i.pravatar.cc/80?img=47"
              alt={`${displayName}'s profile`}
            />
            <button
              className="profile__avatar-edit"
              aria-label="Change profile photo"
              type="button"
            >
              <CameraIcon />
            </button>
          </div>

          {/* Name + Email */}
          <div className="profile__info">
            <p className="profile__name">{displayName}</p>
            <p className="profile__email">{displayEmail}</p>
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="settings-page__divider" role="separator" />

      {/* ── Bio Section ── */}
      <section className="settings-page__bio" aria-label="About">
        <p className="bio__text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
          ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
      </section>
    </div>
  );
}

export default AccountSettingsPage;
