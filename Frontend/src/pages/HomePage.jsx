import { useState } from "react";
import { api } from "../utils/api";
import { validateContactForm } from "../utils/validation";

const initialForm = { name: "", email: "", message: "" };

function HomePage() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setServerError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    setSuccess("");

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      await api.createSubmission({
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      });
      setSuccess("Form Submitted Successfully.");
      setFormData(initialForm);
      setErrors({});
    } catch (err) {
      if (err.errors?.length) {
        const fieldErrors = {};
        err.errors.forEach(({ field, message }) => {
          fieldErrors[field] = message;
        });
        setErrors(fieldErrors);
      } else {
        setServerError(err.message || "Failed to submit. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="main-content">
      <div className="form-card">
        <h2 className="form-title">FILL OUT THE FORM</h2>
        <p className="form-subtitle">We would love to hear from you!</p>

        {success && <p className="alert alert-success">{success}</p>}
        {serverError && <p className="alert alert-error">{serverError}</p>}

        <form onSubmit={handleSubmit} className="form-element" noValidate>
          <div className="input-group">
            <label className="input-label" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="She"
              value={formData.name}
              onChange={handleChange}
              className={`form-input ${errors.name ? "input-error" : ""}`}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="she@example.com"
              value={formData.email}
              onChange={handleChange}
              className={`form-input ${errors.email ? "input-error" : ""}`}
            />
            {errors.email && (
              <span className="field-error">{errors.email}</span>
            )}
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Type your message here.."
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className={`form-input form-textarea ${errors.message ? "input-error" : ""}`}
            />
            {errors.message && (
              <span className="field-error">{errors.message}</span>
            )}
          </div>

          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? "Submitting..." : "SUBMIT"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default HomePage;
