import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Clock3,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Search,
  UserRound,
} from "lucide-react";
import { accountInitials, accountName, readCivimeUser, USER_STORAGE_KEY, type CivimeUser } from "../auth/session";
import { AccountProfile } from "./AccountProfile";
import { engineerProjects, projectRequests, type EngineerProject, type ProjectRequest } from "./engineer-data";
import DesignStudio from "./DesignStudio";
import "./EngineerWorkspace.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const navItems = [
  { key: "dashboard", title: "Dashboard", icon: LayoutDashboard },
  { key: "projects", title: "Current Projects", icon: FolderKanban },
  { key: "requests", title: "Project Requests", icon: FileText },
  { key: "studio", title: "Build Project with AI", icon: BriefcaseBusiness },
  { key: "messages", title: "Contact Customers", icon: MessageCircle },
  { key: "support", title: "Connect with CIVIME", icon: CircleHelp },
] as const;

type Page = (typeof navItems)[number]["key"] | "profile";

function pageFromPath(pathname: string): Page {
  const parts = pathname.replace(/\/$/, "").split("/");
  const path = parts[parts.length - 1];
  if (path === "projects" || path === "requests" || path === "studio" || path === "messages" || path === "support" || path === "profile") return path;
  return "dashboard";
}

function SectionHeading({ eyebrow, title, copy, action }: { eyebrow: string; title: string; copy: string; action?: React.ReactNode }) {
  return (
    <header className="ew-section-heading">
      <div>
        <p className="ew-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="ew-subtitle">{copy}</p>
      </div>
      {action}
    </header>
  );
}

function Progress({ value }: { value: number }) {
  return (
    <div className="ew-progress-line">
      <div className="ew-progress" role="progressbar" aria-label="Project progress" aria-valuenow={value}>
        <span style={{ width: `${value}%` }} />
      </div>
      <strong>{value}%</strong>
    </div>
  );
}

function ProjectCard({ project, compact = false }: { project: EngineerProject; compact?: boolean }) {
  return (
    <article className={`ew-project-card${compact ? " ew-project-card--compact" : ""}`}>
      <img src={project.image} alt="" />
      <div className="ew-project-info">
        <div className="ew-project-topline">
          <span className="ew-status"><span /> In progress</span>
          <button type="button" className="ew-more-button" aria-label={`More options for ${project.title}`}><ArrowUpRight size={17} /></button>
        </div>
        <h3>{project.title}</h3>
        <p>{project.discipline} <span>·</span> {project.location}</p>
        <div className="ew-project-footer"><span>Client <strong>{project.client}</strong></span><span><CalendarDays size={14} /> Due {project.due}</span></div>
        <Progress value={project.progress} />
      </div>
    </article>
  );
}

function RequestCard({ request, onAccept, onPass }: { request: ProjectRequest; onAccept: () => void; onPass: () => void }) {
  return (
    <article className="ew-request-card">
      <img src={request.image} alt="" />
      <div className="ew-request-copy">
        <div className="ew-request-meta"><span className="ew-new-tag">New request</span><span>{request.received}</span></div>
        <h3>{request.title}</h3>
        <p>{request.discipline}</p>
        <div className="ew-request-details"><span>{request.client}</span><span>{request.location}</span><strong>{request.budget}</strong></div>
        <div className="ew-request-actions">
          <button type="button" className="ew-button ew-button--primary" onClick={onAccept}>Accept project <ArrowRight size={15} /></button>
          <button type="button" className="ew-button ew-button--plain" onClick={onPass}>Pass</button>
        </div>
      </div>
    </article>
  );
}

function EmptyState({ title, copy }: { title: string; copy: string }) {
  return <div className="ew-empty"><span><CheckCircle2 size={23} /></span><h2>{title}</h2><p>{copy}</p></div>;
}

export default function EngineerWorkspace() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<CivimeUser>(() => readCivimeUser() ?? {});
  const [page, setPage] = useState<Page>(() => pageFromPath(location.pathname));
  const [projects, setProjects] = useState<EngineerProject[]>(engineerProjects);
  const [requests, setRequests] = useState<ProjectRequest[]>(projectRequests);
  const [mobileNav, setMobileNav] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const [thread, setThread] = useState("villa");
  const [message, setMessage] = useState("");

  // Fetch engineer's projects & requests from Supabase backend
  useEffect(() => {
    const userId = (user as { id?: string }).id;
    if (!userId) return;
    let cancelled = false;

    fetch(`${API_BASE_URL}/api/engineer/${userId}/dashboard`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        if (Array.isArray(data.projects) && data.projects.length > 0) {
          setProjects(data.projects);
        }
        if (Array.isArray(data.requests)) {
          const pendingOnly = data.requests.filter(
            (r: ProjectRequest & { status?: string }) => !r.status || r.status === "pending"
          );
          setRequests(pendingOnly.length > 0 ? pendingOnly : data.requests);
        }
      })
      .catch((err) => console.error("Engineer dashboard fetch error:", err));

    return () => {
      cancelled = true;
    };
  }, [user]);

  useEffect(() => {
    const nextPage = pageFromPath(location.pathname);
    setPage(nextPage);
    setMobileNav(false);
    setProfileMenu(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    document.title = `${page === "profile" ? "My Profile" : navItems.find((item) => item.key === page)?.title ?? "Dashboard"} | CIVIME`;
  }, [page]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const name = accountName(user);
  const firstName = name.split(/\s+/)[0];
  const visibleProjects = useMemo(() => {
    const search = query.trim().toLowerCase();
    return projects.filter((project) => `${project.title} ${project.client} ${project.location}`.toLowerCase().includes(search));
  }, [projects, query]);

  function go(next: Page) {
    navigate(`/engineer/${next === "dashboard" ? "dashboard" : next}`);
    setPage(next);
    setMobileNav(false);
    setProfileMenu(false);
  }

  function saveProfile(next: CivimeUser) {
    setUser(next);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("civime-user-change"));
  }

  async function respondToRequest(request: ProjectRequest, accepted: boolean) {
    const nextStatus = accepted ? "accepted" : "declined";

    // Update status in Supabase
    try {
      await fetch(`${API_BASE_URL}/api/engineer/requests/${request.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
    } catch (err) {
      console.error("Failed to update request status:", err);
    }

    setRequests((items) => items.filter((item) => item.id !== request.id));

    if (accepted) {
      const project: EngineerProject = {
        id: request.id,
        title: request.title,
        client: request.client,
        location: request.location,
        discipline: request.discipline,
        image: request.image,
        progress: 0,
        due: "To be agreed",
      };
      setProjects((items) => [project, ...items]);
      setNotice(`${request.title} added to current projects.`);
      go("projects");
    } else {
      setNotice(`Passed on ${request.title}.`);
    }
  }

  function logout() {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.dispatchEvent(new Event("civime-user-change"));
    navigate("/login", { replace: true });
  }

  const pageTitle = page === "profile" ? "My Profile" : navItems.find((item) => item.key === page)?.title ?? "Dashboard";

  return (
    <div className="ew-shell">
      {mobileNav && <button type="button" aria-label="Close dashboard menu" className="ew-backdrop" onClick={() => setMobileNav(false)} />}
      <aside className={`ew-sidebar${mobileNav ? " ew-sidebar--open" : ""}`}>
        <button className="ew-brand" type="button" onClick={() => go("dashboard")} aria-label="CIVIME engineer dashboard">
          <img src="/civime/dashboard/logo.png" alt="CIVIME" />
          <span>ENGINEER<br />WORKSPACE</span>
        </button>
        <nav aria-label="Engineer dashboard">
          <p className="ew-nav-label">WORKSPACE</p>
          {navItems.map(({ key, title, icon: Icon }) => (
            <button type="button" key={key} aria-current={page === key ? "page" : undefined} onClick={() => go(key)}>
              <Icon size={18} /><span>{title}</span>
              {key === "requests" && requests.length > 0 && <small>{requests.length}</small>}
            </button>
          ))}
          <p className="ew-nav-label ew-nav-label--account">ACCOUNT</p>
          <button type="button" aria-current={page === "profile" ? "page" : undefined} onClick={() => go("profile")}><UserRound size={18} /><span>My Profile</span></button>
        </nav>
        <div className="ew-sidebar-note"><span>Build with purpose.</span><strong>Build with CIVIME.</strong></div>
      </aside>

      <main className="ew-main">
        <header className="ew-topbar">
          <div className="ew-topbar-left">
            <button type="button" aria-label="Open dashboard menu" aria-expanded={mobileNav} className="ew-mobile-menu" onClick={() => setMobileNav((open) => !open)}><Menu size={21} /></button>
            <span className="ew-breadcrumb">Engineer workspace <span>/</span> {pageTitle}</span>
          </div>
          <div className="ew-topbar-actions">
            <button type="button" className="ew-icon-button" aria-label="Notifications" onClick={() => setNotice("You’re all caught up.")}><Bell size={19} />{requests.length > 0 && <i />}</button>
            <div className="ew-profile-wrap">
              <button type="button" className="ew-profile-button" aria-expanded={profileMenu} onClick={() => setProfileMenu((open) => !open)}>
                <span className="ew-avatar">{accountInitials(user)}</span>
                <span className="ew-profile-name">{name}</span>
                <ChevronDown size={15} />
              </button>
              {profileMenu && <div className="ew-profile-menu">
                <button type="button" onClick={() => go("profile")}><UserRound size={16} /> My Profile</button>
                <button type="button" onClick={() => go("dashboard")}><LayoutDashboard size={16} /> Dashboard</button>
                <button type="button" onClick={logout}><LogOut size={16} /> Log out</button>
              </div>}
            </div>
          </div>
        </header>

        <div className="ew-content">
          {page === "dashboard" && <>
            <section className="ew-welcome">
              <div>
                <p className="ew-eyebrow">ENGINEER DASHBOARD</p>
                <h1>Welcome back, {firstName}.</h1>
                <p>Here’s an overview of your projects and new opportunities.</p>
              </div>
              <button type="button" className="ew-button ew-button--primary" onClick={() => go("requests")}>Review requests <ArrowRight size={16} /></button>
            </section>

            <section className="ew-metrics" aria-label="Workspace overview">
              <article><span className="ew-metric-icon ew-metric-icon--green"><FolderKanban size={19} /></span><div><p>Active projects</p><strong>{projects.length}</strong></div><button type="button" onClick={() => go("projects")} aria-label="View active projects"><ArrowUpRight size={16} /></button></article>
              <article><span className="ew-metric-icon ew-metric-icon--orange"><FileText size={19} /></span><div><p>New requests</p><strong>{requests.length}</strong></div><button type="button" onClick={() => go("requests")} aria-label="View project requests"><ArrowUpRight size={16} /></button></article>
              <article><span className="ew-metric-icon ew-metric-icon--blue"><MessageCircle size={19} /></span><div><p>Customer messages</p><strong>3</strong></div><button type="button" onClick={() => go("messages")} aria-label="View customer messages"><ArrowUpRight size={16} /></button></article>
              <article><span className="ew-metric-icon ew-metric-icon--sand"><UserRound size={19} /></span><div><p>Profile status</p><strong>{user.specialization && user.location ? "Ready" : "Finish"}</strong></div><button type="button" onClick={() => go("profile")} aria-label="Complete profile"><ArrowUpRight size={16} /></button></article>
            </section>

            <section className="ew-section">
              <div className="ew-section-bar"><div><p className="ew-eyebrow">OPPORTUNITIES</p><h2>Project requests</h2></div><button type="button" className="ew-text-link" onClick={() => go("requests")}>View all <ArrowRight size={15} /></button></div>
              <div className="ew-request-grid">
                {requests.slice(0, 2).map((request) => <RequestCard key={request.id} request={request} onAccept={() => respondToRequest(request, true)} onPass={() => respondToRequest(request, false)} />)}
                {!requests.length && <EmptyState title="You’re up to date" copy="New project requests will appear here." />}
              </div>
            </section>

            <section className="ew-section ew-section--last">
              <div className="ew-section-bar"><div><p className="ew-eyebrow">IN PROGRESS</p><h2>Current projects</h2></div><button type="button" className="ew-text-link" onClick={() => go("projects")}>Open projects <ArrowRight size={15} /></button></div>
              <div className="ew-project-grid">{projects.slice(0, 2).map((project) => <ProjectCard key={project.id} project={project} compact />)}</div>
            </section>
          </>}

          {page === "projects" && <>
            <SectionHeading eyebrow="PROJECT WORKSPACE" title="Current projects" copy="Track progress and keep your active engineering work in one place." action={<button type="button" className="ew-button ew-button--primary" onClick={() => go("requests")}>Find a project <ArrowRight size={16} /></button>} />
            <label className="ew-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or customers" aria-label="Search projects or customers" /></label>
            <div className="ew-project-list">{visibleProjects.map((project) => <ProjectCard key={project.id} project={project} />)}{!visibleProjects.length && <EmptyState title="No matching projects" copy="Try another project name or customer." />}</div>
          </>}

          {page === "requests" && <>
            <SectionHeading eyebrow="NEW OPPORTUNITIES" title="Project requests" copy="Review project briefs and choose the work that suits your practice." />
            <div className="ew-request-list">{requests.map((request) => <RequestCard key={request.id} request={request} onAccept={() => respondToRequest(request, true)} onPass={() => respondToRequest(request, false)} />)}{!requests.length && <EmptyState title="No pending requests" copy="You’ve reviewed every project request for now." />}</div>
          </>}

          {page === "studio" && <DesignStudio active onSave={(design) => setNotice(`${design.title || "Design concept"} saved to your workspace.`)} onConnect={() => go("messages")} />}

          {page === "messages" && <Messages projects={projects} selected={thread} setSelected={setThread} message={message} setMessage={setMessage} notify={setNotice} />}

          {page === "support" && <Support />}

          {page === "profile" && <AccountProfile user={user} engineer onSave={saveProfile} />}
        </div>
      </main>
      {notice && <div className="ew-toast" role="status"><Check size={17} />{notice}</div>}
    </div>
  );
}

function Messages({ projects, selected, setSelected, message, setMessage, notify }: {
  projects: EngineerProject[];
  selected: string;
  setSelected: (id: string) => void;
  message: string;
  setMessage: (value: string) => void;
  notify: (value: string) => void;
}) {
  const clients = projects.slice(0, 2);
  const current = clients.find((project) => project.id === selected) ?? clients[0];
  const [sent, setSent] = useState<string[]>([]);
  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) return;
    setSent((items) => [...items, message.trim()]);
    setMessage("");
    notify("Message sent to customer.");
  }

  return <>
    <SectionHeading eyebrow="CUSTOMER COMMUNICATION" title="Contact customers" copy="Keep project conversations and updates together." />
    <section className="ew-messages">
      <aside className="ew-message-list"><h2>Conversations</h2>{clients.map((project) => <button type="button" key={project.id} aria-pressed={selected === project.id} onClick={() => setSelected(project.id)}><span className="ew-message-avatar">{project.client.split(" ").map((part) => part[0]).join("")}</span><span><strong>{project.client}</strong><small>{project.title}</small></span><Clock3 size={14} /></button>)}</aside>
      {current ? <div className="ew-message-thread"><header><div><p className="ew-eyebrow">PROJECT THREAD</p><h2>{current.client}</h2><p>{current.title}</p></div><span className="ew-status"><span /> Active project</span></header><div className="ew-message-bubbles"><p className="ew-message-bubble">Hello, can you share an update on the next project milestone?</p><p className="ew-message-date">Today</p>{sent.map((text, index) => <p className="ew-message-bubble ew-message-bubble--sent" key={`${text}-${index}`}>{text}</p>)}</div><form onSubmit={send}><input value={message} onChange={(event) => setMessage(event.target.value)} aria-label="Write a message" placeholder="Write a message…" /><button type="submit" aria-label="Send message"><ArrowRight size={18} /></button></form></div> : <EmptyState title="No conversations yet" copy="Accept a project request to start a customer conversation." />}
    </section>
  </>;
}

function Support() {
  return <>
    <SectionHeading eyebrow="CIVIME SUPPORT" title="How can we help?" copy="Get help with your workspace, project requests, and account." />
    <section className="ew-support-card"><div className="ew-support-art"><img src="/civime/dashboard/support-hero.webp" alt="" /></div><div><span className="ew-metric-icon ew-metric-icon--orange"><CircleHelp size={20} /></span><h2>Talk with the CIVIME team</h2><p>Send us a note about your engineer workspace and our team will help you get moving.</p><a className="ew-button ew-button--primary" href="/contact">Contact CIVIME <ArrowRight size={16} /></a></div></section>
    <section className="ew-help-links"><article><h2>Project requests</h2><p>Review the scope, location, and budget before you accept a new project.</p></article><article><h2>Profile visibility</h2><p>Keep your location and specialisation current so customers can find your work.</p></article></section>
  </>;
}