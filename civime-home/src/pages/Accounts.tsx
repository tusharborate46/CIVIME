import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { specialties } from "../data/catalog";
import { Icon, Photo } from "../components/Artwork";
import { shell, surface, muted } from "../styles/classes";
import { Eyebrow } from "../components/Headings";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function AccountLayout({
  tag,
  title,
  copy,
  children,
}: {
  tag: string;
  title: string;
  copy: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`${shell} grid items-start gap-5 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-4`}
    >
      <figure className="relative isolate order-last min-h-68 overflow-hidden rounded-[18px] bg-forest lg:sticky lg:top-24 lg:order-first lg:min-h-[min(660px,74vh)]">
        <Photo
          name="market-office"
          alt="A contemporary glass and sandstone office building"
          eager
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <figcaption className="absolute inset-x-3 bottom-3 rounded-xl border border-white/25 bg-forest/95 px-5 py-5 text-white backdrop-blur-sm sm:inset-x-5 sm:bottom-5 sm:px-7">
          <p className="text-sm font-bold tracking-widest text-[#ecd6bc] uppercase">
            The CIVIME marketplace
          </p>
          <p className="mt-2 font-editorial text-[clamp(1.5rem,3vw,2.65rem)] leading-tight">
            Better projects start with better connections.
          </p>
        </figcaption>
      </figure>
      <div className={`${surface} min-w-0 border-t-2 border-t-bronze p-5 sm:p-8 lg:p-10`}>
        <Eyebrow>{tag}</Eyebrow>
        <h1 className="font-editorial text-[clamp(2.4rem,4.6vw,4.25rem)] leading-none tracking-[-.035em] text-forest">
          {title}
        </h1>
        <p className={`mt-4 mb-7 text-sm leading-relaxed ${muted}`}>{copy}</p>
        {children}
      </div>
    </section>
  );
}

const inlineLink =
  "inline-flex min-h-11 items-center font-bold text-[#913b11] underline underline-offset-4 hover:text-[#172c46]";

const inputClass =
  "rounded-xl border border-rule bg-ivory px-3 py-2.5 text-sm font-normal text-forest outline-none focus:border-bronze";

const labelClass = "grid gap-1 text-sm font-bold text-forest";

export function Login({ reset = false }: { reset?: boolean }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [loggedUser, setLoggedUser] = useState<{ full_name: string; role: string } | null>(null);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");
    setLoggedUser(null);
    const dashboardTab = window.open("about:blank", "_blank");

    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Invalid email or password");
      }

      localStorage.setItem(
        "civime_user",
        JSON.stringify({ ...data, name: data.full_name }),
      );
      setLoggedUser(data);
      setStatus("success");
      setFeedback(`Welcome back, ${data.full_name}! You are now signed in.`);
      if (dashboardTab && !dashboardTab.closed) {
        dashboardTab.location.assign("/customer/dashboard");
      } else {
        navigate("/customer/dashboard", { replace: true });
      }
    } catch (err) {
      dashboardTab?.close();
      setStatus("error");
      setFeedback(
        err instanceof TypeError
          ? "Could not reach the CIVIME backend at localhost:5000. Start the backend and try again."
          : err instanceof Error
            ? err.message
            : "Login failed",
      );
    }
  }

  async function handleReset(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    // Basic validation for reset request
    if (!email.includes("@")) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("success");
    setFeedback(
      `Password reset request noted for ${email}. Please contact support/admin to finalize reset.`
    );
  }

  return (
    <AccountLayout
      tag="CIVIME accounts"
      title={reset ? "Reset Your Password." : "Welcome Back."}
      copy={
        reset
          ? "Enter your registered email address to request a password reset."
          : "Sign in with your CIVIME account email and password."
      }
    >
      {reset ? (
        <form onSubmit={handleReset} className="grid gap-4">
          <label className={labelClass}>
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClass}
            />
          </label>
          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-xl bg-forest px-5 py-2.5 text-sm font-bold text-white transition hover:bg-forest/90 disabled:opacity-60"
          >
            {status === "loading" ? "Submitting..." : "Request Password Reset"}
          </button>
          {feedback && (
            <p
              className={`text-sm font-semibold ${
                status === "success" ? "text-forest" : "text-red-700"
              }`}
            >
              {feedback}
            </p>
          )}
          <Link to="/login" className={`${inlineLink} mt-2`}>
            Back to Login
          </Link>
        </form>
      ) : (
        <>
          <form onSubmit={handleLogin} className="grid gap-4">
            <label className={labelClass}>
              Email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Password
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={inputClass}
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-x-2 text-sm">
              <label className="flex min-h-11 cursor-pointer items-center gap-2">
                <input className="size-4 accent-[#172c46]" type="checkbox" />
                Remember me
              </label>
              <Link className={inlineLink} to="/login/reset">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-xl bg-forest px-5 py-2.5 text-sm font-bold text-white transition hover:bg-forest/90 disabled:opacity-60"
            >
              {status === "loading" ? "Signing in..." : "Login"}
            </button>

            {feedback && (
              <p
                className={`text-sm font-semibold ${
                  status === "success" ? "text-forest" : "text-red-700"
                }`}
              >
                {feedback}
              </p>
            )}
          </form>

          {loggedUser && (
            <div className="mt-4 rounded-xl border border-forest/30 bg-ivory p-3 text-sm text-forest">
              Signed in as <strong>{loggedUser.full_name}</strong> ({loggedUser.role})
            </div>
          )}

          <div className="mt-5 border-t border-[#e5d8cc] pt-2 text-sm">
            <p>
              New to CIVIME?{" "}
              <Link className={inlineLink} to="/register">
                Create an Account
              </Link>
            </p>
            <p>
              Register as a{" "}
              <Link className={inlineLink} to="/register?role=client">
                Client
              </Link>{" "}
              or{" "}
              <Link className={inlineLink} to="/register?role=engineer">
                Engineer
              </Link>
              .
            </p>
          </div>
        </>
      )}
    </AccountLayout>
  );
}

export function Register() {
  const [params] = useSearchParams();
  const role = params.get("role");
  const engineer = role === "engineer";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialization, setSpecialization] = useState(specialties[0] || "Civil Engineer");
  const [location, setLocation] = useState("");
  const [qualifications, setQualifications] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleRegister(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    if (password.length < 6) {
      setStatus("error");
      setFeedback("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setStatus("error");
      setFeedback("Passwords do not match.");
      return;
    }

    const dbRole = engineer ? "provider" : "customer";

    try {
      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          phone: phone || null,
          password,
          role: dbRole,
          // Extra fields for engineer profile (optional for backend)
          specialization: engineer ? specialization : undefined,
          location: engineer ? location : undefined,
          qualifications: engineer ? qualifications : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Registration failed");
      }

      setStatus("success");
      setFeedback(
        `Account created successfully for ${data.full_name}! You can now log in.`
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setSpecialization(specialties[0] || "Civil Engineer");
      setLocation("");
      setQualifications("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Registration failed");
    }
  }

  return (
    <AccountLayout
      tag="Join CIVIME"
      title="Get Started with CIVIME."
      copy="Choose the role that fits your work. Your registration is saved securely in the CIVIME PostgreSQL database."
    >
      <div className="mb-6 grid gap-2 sm:grid-cols-2" aria-label="Registration role">
        {(
          [
            ["client", "home", "Client", "Plan a project and look for expertise."],
            ["engineer", "helmet", "Engineer", "Present a specialization and explore work."],
          ] as const
        ).map(([value, icon, title, description]) => (
          <Link
            key={value}
            to={`?role=${value}`}
            preventScrollReset
            aria-current={role === value ? "true" : undefined}
            className={`flex min-h-20 items-center gap-3 rounded-xl border p-3 text-sm hover:bg-[#ffead9] ${
              role === value ? "border-[#913b11] bg-[#fff3e8]" : "border-[#bcab9c] bg-white"
            }`}
          >
            <Icon name={icon} size={23} />
            <span>
              <strong className="block">
                Register as a{value === "engineer" ? "n" : ""} {title}
              </strong>
              <span className={muted}>{description}</span>
            </span>
          </Link>
        ))}
      </div>

      {role === "client" || engineer ? (
        <>
          <h2 className="mb-4 text-xl font-extrabold">
            {engineer ? "Engineer details" : "Client details"}
          </h2>

          <form onSubmit={handleRegister} className="grid gap-4">
            <label className={labelClass}>
              Full Name
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className={inputClass}
              />
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className={labelClass}>
                Email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Phone
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9999999999"
                  className={inputClass}
                />
              </label>
            </div>

            {engineer && (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className={labelClass}>
                    Specialization
                    <select
                      value={specialization}
                      onChange={(e) => setSpecialization(e.target.value)}
                      className={inputClass}
                    >
                      {specialties.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className={labelClass}>
                    Location
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="City, state"
                      className={inputClass}
                    />
                  </label>
                </div>

                <label className={labelClass}>
                  Qualifications or professional details
                  <textarea
                    required
                    minLength={10}
                    rows={3}
                    value={qualifications}
                    onChange={(e) => setQualifications(e.target.value)}
                    placeholder="Describe your background or scope of practice."
                    className={inputClass}
                  />
                </label>
              </>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <label className={labelClass}>
                Password
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Confirm Password
                <input
                  type="password"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className={inputClass}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-xl bg-forest px-5 py-2.5 text-sm font-bold text-white transition hover:bg-forest/90 disabled:opacity-60"
            >
              {status === "loading" ? "Creating Account..." : "Register"}
            </button>

            {feedback && (
              <p
                className={`text-sm font-semibold ${
                  status === "success" ? "text-forest" : "text-red-700"
                }`}
              >
                {feedback}
              </p>
            )}
          </form>
        </>
      ) : (
        <p className="rounded-xl bg-[#fff3e8] p-4 text-sm">
          Select a role above to open its registration form.
        </p>
      )}

      <p className="mt-4 border-t border-[#e5d8cc] pt-2 text-sm">
        Already have an account?{" "}
        <Link className={inlineLink} to="/login">
          Back to Login
        </Link>
      </p>
    </AccountLayout>
  );
}
