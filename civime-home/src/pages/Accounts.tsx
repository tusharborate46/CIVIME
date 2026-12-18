import { type ReactNode } from "react";
import { Link, useSearchParams } from "react-router";
import { specialties } from "../data/catalog";
import { Icon, Photo } from "../components/Artwork";
import { shell, surface, muted } from "../styles/classes";
import { Eyebrow } from "../components/Headings";
import { FieldsForm, email, password, phone, fullName, confirm } from "../components/FieldsForm";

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

export function Login({ reset = false }: { reset?: boolean }) {
  return (
    <AccountLayout
      tag="CIVIME accounts · Preview"
      title={reset ? "Reset Your Password." : "Welcome Back."}
      copy={
        reset
          ? "Preview the password reset form with a sample email. No reset link will be sent."
          : "Preview the sign-in experience using sample details. Authentication is not connected."
      }
    >
      {reset ? (
        <>
          <FieldsForm
            key="reset"
            specs={[email]}
            submit="Preview Password Reset"
            success="Your email format was validated. No reset link was sent."
          />
          <Link to="/login" className={`${inlineLink} mt-2`}>
            Back to Login
          </Link>
        </>
      ) : (
        <>
          <FieldsForm
            key="login"
            specs={[
              email,
              {
                ...password,
                auto: "current-password",
                min: undefined,
                placeholder: "Enter a sample password",
              },
            ]}
            submit="Login"
            success="The sign-in form passed validation. No credentials were checked, and you’re not signed in."
          >
            <div className="flex flex-wrap items-center justify-between gap-x-2 text-sm">
              <label className="flex min-h-11 cursor-pointer items-center gap-2">
                <input className="size-4 accent-[#172c46]" type="checkbox" />
                Remember me (preview)
              </label>
              <Link className={inlineLink} to="/login/reset">
                Forgot password?
              </Link>
            </div>
          </FieldsForm>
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
  return (
    <AccountLayout
      tag="Join CIVIME · Preview"
      title="Get Started with CIVIME."
      copy="Choose the role that fits your work. These forms validate sample information locally and do not create or store an account."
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
            className={`flex min-h-20 items-center gap-3 rounded-xl border p-3 text-sm hover:bg-[#ffead9] ${role === value ? "border-[#913b11] bg-[#fff3e8]" : "border-[#bcab9c] bg-white"}`}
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
          <FieldsForm
            key={role}
            specs={[
              fullName,
              email,
              phone,
              ...(engineer
                ? [
                    { name: "specialization", title: "Specialization", options: specialties },
                    { name: "location", title: "Location", placeholder: "City, state" },
                    {
                      name: "qualifications",
                      title: "Qualifications or professional details",
                      type: "textarea",
                      min: 10,
                      placeholder: "Describe a sample background or scope of practice.",
                    },
                  ]
                : []),
              password,
              confirm,
            ]}
            submit="Preview Registration"
            success={`The ${role} form passed validation. No account was created and none of your details were saved.`}
          />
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
