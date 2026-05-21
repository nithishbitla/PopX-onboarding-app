import React, { useState } from "react";
import "./LoginPage.css";

/**
 * LoginPage
 * Email + password sign-in form.
 * On success navigates to Account Settings with minimal user data.
 */
function LoginPage({ navigate }) {
  const [form, setForm] = useState({
    emailAddress: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass email through so Account Settings can display it
    navigate("account-settings", {
      fullName: "Marry Doe",
      emailAddress: form.emailAddress,
    });
  };

  return (
    <div className="page login-page">
      <div className="login-page__inner">
        <h1 className="login-page__title">
          Signin to your<br />PopX account
        </h1>
        <p className="login-page__subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <form
          className="login-page__form"
          onSubmit={handleSubmit}
          noValidate
        >
          {/* Email */}
          <div className="field">
            <label htmlFor="emailAddress" className="field__label field__label--required">
              Email Address
            </label>
            <input
              id="emailAddress"
              name="emailAddress"
              type="email"
              className="field__input"
              placeholder="Enter email address"
              value={form.emailAddress}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="field">
            <label htmlFor="password" className="field__label field__label--required">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="field__input"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary login-page__submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
