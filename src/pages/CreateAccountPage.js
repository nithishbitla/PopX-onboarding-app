import React, { useState } from "react";
import "./CreateAccountPage.css";

/**
 * CreateAccountPage
 * Registration form. Fields: full name, phone, email, password,
 * company name (optional), and agency radio.
 * On submit, stores form data and navigates to Account Settings.
 */
function CreateAccountPage({ navigate }) {
  const [form, setForm] = useState({
    fullName: "",
    phoneNumber: "",
    emailAddress: "",
    password: "",
    companyName: "",
    isAgency: "yes",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("account-settings", form);
  };

  return (
    <div className="page create-account-page">
      <div className="create-account-page__inner">
        <h1 className="create-account-page__title">
          Create your<br />PopX account
        </h1>

        <form
          className="create-account-page__form"
          onSubmit={handleSubmit}
          noValidate
        >
          {/* Full Name */}
          <div className="field">
            <label htmlFor="fullName" className="field__label field__label--required">
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              className="field__input"
              placeholder="Enter full name"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone Number */}
          <div className="field">
            <label htmlFor="phoneNumber" className="field__label field__label--required">
              Phone number
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              className="field__input"
              placeholder="Enter phone number"
              value={form.phoneNumber}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="field">
            <label htmlFor="emailAddress" className="field__label field__label--required">
              Email address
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

          {/* Company Name (optional) */}
          <div className="field">
            <label htmlFor="companyName" className="field__label">
              Company name
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              className="field__input"
              placeholder="Enter company name"
              value={form.companyName}
              onChange={handleChange}
            />
          </div>

          {/* Agency Radio */}
          <div className="radio-group">
            <span className="radio-group__label radio-group__label--required">
              Are you an Agency?
            </span>
            <div className="radio-group__options">
              <label className="radio-option">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  className="radio-option__input"
                  checked={form.isAgency === "yes"}
                  onChange={handleChange}
                />
                <span className="radio-option__text">Yes</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  className="radio-option__input"
                  checked={form.isAgency === "no"}
                  onChange={handleChange}
                />
                <span className="radio-option__text">No</span>
              </label>
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateAccountPage;
