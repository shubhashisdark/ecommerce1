import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { growthcloud } from "../../lib/growthcloud";

const Registrationform = () => {
  async function handleRegister(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.email?.value?.trim();
    const firstName = form.firstName?.value?.trim();
    const gc = growthcloud();

    // Real signup is not built yet — but GrowthCloud still posts the lead
    if (email && gc) {
      const identifyRes = await gc.identify(email, {
        firstName,
        source: "website",
        lifecycleStage: "lead",
      });
      await gc.submitForm("registration_form", {
        email,
        firstName,
      });

      if (identifyRes?.success) {
        toast.success("Lead sent to Growth Cloud");
      } else {
        toast.error(
          identifyRes?.error?.message || "Growth Cloud request failed"
        );
      }
      return;
    }

    toast.error("Register functionality is not live yet");
  }

  return (
    <section className="loginform">
      <div className="container-login">
        <div className="wrapper">
          <div className="heading-login">
            <h1>Sign Up</h1>
            <p>
              Already a user ?{" "}
              <span>
                <Link to="/login">Login here</Link>
              </span>
            </p>
          </div>
          <form
            id="registration_form"
            onSubmit={handleRegister}
            className="form"
            action=""
          >
            <label className="label name">
              Name
              <input type="text" name="firstName" />
            </label>
            <label className="label">
              Email
              <input type="email" name="email" required />
            </label>
            <label className="label">
              Password
              <input type="password" name="password" />
            </label>
            <p className="forgot-pass">
              By signing up you agree to our{" "}
              <span>
                <Link to="/termsNconditions">terms & conditions</Link>
              </span>
            </p>
            <button className="submit-btn">Sign Up</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Registrationform;
