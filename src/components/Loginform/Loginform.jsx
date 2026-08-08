import React from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { growthcloud } from "../../lib/growthcloud";
import "./loginform.css";

const Loginform = () => {
  async function handleLogin(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.email?.value?.trim();
    const gc = growthcloud();

    // Real auth is not built yet — but GrowthCloud still posts the lead
    if (email && gc) {
      const identifyRes = await gc.identify(email, {
        source: "website",
        lifecycleStage: "lead",
      });
      await gc.track("login_attempt", { email });

      if (identifyRes?.success) {
        toast.success("Lead sent to Growth Cloud");
      } else {
        toast.error(
          identifyRes?.error?.message || "Growth Cloud request failed"
        );
      }
      return;
    }

    toast.error("Login functionality is not live yet");
  }

  return (
    <>
      <section className="loginform">
        <div className="container-login">
          <div className="wrapper">
            <div className="heading-login">
              <h1>Sign In</h1>
              <p>
                New User ?{" "}
                <span>
                  <Link to="/registration">Create an account</Link>
                </span>
              </p>
            </div>
            <form
              id="login_form"
              onSubmit={handleLogin}
              className="form"
              action=""
            >
              <label className="label">
                Email
                <input type="email" name="email" required />
              </label>
              <label className="label">
                Password
                <input type="password" name="password" />
              </label>
              <p className="forgot-pass">
                Forgot Password ?{" "}
                <span>
                  <Link to="/forgot-password">Cick here to reset</Link>
                </span>
              </p>
              <button className="submit-btn">Sign In</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Loginform;
