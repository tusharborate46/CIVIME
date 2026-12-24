import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, CSSProperties, FormEvent, ReactNode } from 'react'
import { useNavigate } from 'react-router'
import DesignStudio from './DesignStudio'
import EngineerDirectory, { engineers, EngineerProfile } from './EngineerDirectory'
import type { Engineer } from './EngineerDirectory'
import ProjectWorkspace, { projectTypes, statusLabels, statusOf } from './ProjectWorkspace'
import type { Project, Status } from './ProjectWorkspace'
import Communications, { SupportPage } from './Communications'
import Community from './Community'
import { AccountProfile } from './AccountProfile'
import { readCivimeUser, USER_STORAGE_KEY, type CivimeUser } from '../auth/session'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function getLoggedInUser(): { id?: string; full_name?: string; name?: string; role?: string } | null {
  try {
    return JSON.parse(localStorage.getItem('civime_user') ?? 'null')
  } catch {
    return null
  }
}

const drawings = {
  home: 'M3 11l9-8 9 8M5 10v11h5v-7h4v7h5V10',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-6-4-2 6-6 2 2-6z',
  spark: 'M9 3l2.1 5.9L17 11l-5.9 2.1L9 19l-2.1-5.9L1 11l5.9-2.1L9 3zM18 2v6m-3-3h6m-2 9 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14z',
  helmet: 'M3 16v-2a9 9 0 0 1 6-8.5m6 0a9 9 0 0 1 6 8.5v2M9 13V4h6v9M2 16h20v4H2z',
  folder: 'M2 7h8l2 2h10v12H2zM2 7V4h8l2 2h8v3',
  chat: 'M21 14a4 4 0 0 1-4 4H9l-5 4v-4a3 3 0 0 1-2-3V7a4 4 0 0 1 4-4h11a4 4 0 0 1 4 4zM7 11h.01m5 0h.01m5 0h.01',
  support: 'M3 13v-2a9 9 0 0 1 18 0v5m-18-4h4v7H3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zm18 0h-4v7h4m0-3v3a3 3 0 0 1-3 3h-4',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-2 7-3 9h18c-1-2-3-2-3-9zM10 21h4M12 1v2',
  down: 'm6 9 6 6 6-6',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  calendar: 'M3 5h18v16H3zM3 9h18M8 3v4m8-4v4m-9 6h2m2 0h2m2 0h2m-10 4h2m2 0h2',
  more: 'M12 5h.01M12 12h.01M12 19h.01',
  check: 'm5 12 4 4L19 6',
  edit: 'm4 16-1 5 5-1L21 7l-4-4L4 16zm10-10 4 4',
  close: 'm6 6 12 12M18 6 6 18',
  menu: 'M3 6h18M3 12h18M3 18h18',
  person: 'M7 12c-1-1-2-2-2-4V7a7 7 0 0 1 5-6h4a7 7 0 0 1 5 6v1c0 2-1 3-2 4M5 8h14M10 1v5m4-5v5M7 12c0 4 3 6 5 6s5-2 5-6M8 17c-4 1-6 3-6 6h20c0-3-2-5-6-6m-9 2 5 3 5-3',
} as const
type IconName = keyof typeof drawings

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={name === 'more' ? 3.8 : 1.65} strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={drawings[name]} /></svg>
}

function Blueprint({ className, skyline = false }: { className?: string; skyline?: boolean }) {
  const building = (x: number, y: number, scale: number) => (
    <g transform={`translate(${x} ${y}) scale(${scale})`} key={`${x}-${y}`}>
      <path d="M8 214V76L105 4l83 55v163l-83 32L8 233zm0-138 97-62 83 53M105 4v250M8 214l97 22 83-24M8 145l97-31 83 20M8 154l97-27 83 15M8 83l97-60 83 50M8 232l-13 8 110 23 101-37-18-4m-94 12v-67l-21-1v62m47 3v-66l22-5v65m-14-58v61m31-10v-65l18-4v65" />
      {Array.from({ length: 10 }, (_, i) => { const a = 16 + i * 8; const b = 112 + i * 7; return <path key={i} d={`M${a} ${77-(a-8)*.62}v${68+(a-8)*.3}m3 ${-68-(a-8)*.3}v${68+(a-8)*.3}M${b} ${25+(b-105)*.6}v${91-(b-105)*.37}m3 ${-91+(b-105)*.37}v${91-(b-105)*.37}`} /> })}
      <path d="M15 162v49l11 3v-55m9-2v59l11 2v-65m9-3v70l11 2v-76M5 245l100 24 101-36M35 100l54-28v15l-54 24zM124 66l49 21v11l-49-19z" />
    </g>
  )
  return <svg className={className} aria-hidden="true" viewBox={skyline ? '0 0 460 150' : '0 0 190 265'} fill="none" stroke="currentColor" strokeWidth=".8">{skyline ? [[0,107,.36],[32,85,.42],[65,72,.45],[122,2,.75],[198,31,.72],[258,7,.57],[299,52,.46],[326,45,.53],[366,76,.43],[398,86,.38]].map(([x,y,s]) => building(x,y,s)) : building(-4,0,1)}</svg>
}

const asset = (name: string) => `/civime/dashboard/${name}.webp`
const icons: IconName[] = ['home', 'spark', 'helmet', 'person', 'folder', 'chat', 'support', 'compass']
const iconLabels = ['Home', 'Sparkles', 'Hard hat', 'Engineer', 'Folder', 'Message', 'Headset', 'Compass']
const seed = {
  brand: 'CIVIME', logo: '/civime/dashboard/logo.png', name: 'Namya Shett', initials: 'N',
  greeting: 'Hello Namya! ', welcome: 'WELCOME TO CIVIME',
  intro: 'Your one-stop workspace to explore engineers,\ndesign projects and bring your ideas to life.',
  start: 'Start a Project', hero: asset('villa'),
  quickTitle: 'Quick Actions', projectsTitle: 'My Projects', all: 'View All Projects',
  supportTitle: 'Connect with CIVIME', supportCopy: 'Need help? Have a question? Our team is here to assist you.', supportButton: 'Contact CIVIME', supportImage: asset('support'),
  tagline: 'Build Better.\nBuild Smarter.\nwith', taglineAccent: 'CIVIME.', sidebarImage: '', skylineImage: '',
  forest: '#203f32', paper: '#f7f3e9', rust: '#a63706', ink: '#142f25',
  newStatus: 'In Progress', doneStatus: 'Completed', createdLabel: 'Created on', dueLabel: 'Due:', completedLabel: 'Completed on', progressLabel: 'Complete',
  notificationsTitle: 'Notifications', notificationsCopy: 'You’re all caught up.',
  nav: [
    { title: 'Dashboard', icon: 'home' },
    { title: 'Build My Design\nwith AI', icon: 'spark' },
    { title: 'Find Engineers\nNear Me', icon: 'person' },
    { title: 'Community', icon: 'compass' },
    { title: 'My Projects', icon: 'folder' },
    { title: 'Contact / Message\nEngineers', icon: 'chat' },
    { title: 'Connect with CIVIME', icon: 'support' },
  ] as {title: string; icon: IconName}[],
  actions: [
    { title: 'Build My Design\nwith AI', copy: 'Turn your ideas into\nstunning designs.', icon: 'spark', image: '' },
    { title: 'Find Engineers\nNear Me', copy: 'Discover verified civil\nengineers in your area.', icon: 'helmet', image: asset('engineer') },
    { title: 'My Projects', copy: 'Track and manage\nyour projects.', icon: 'folder', image: asset('plan') },
    { title: 'Contact / Message\nEngineers', copy: 'Get in touch with\nprofessionals.', icon: 'chat', image: asset('message') },
  ] as {title: string; copy: string; icon: IconName; image: string}[],
  projects: [
    { id: 'villa', title: 'Modern Villa Design', image: asset('villa'), created: '2026-12-14', end: '2027-06-30', progress: 70, type: 'Residential', engineerId: 'arun', conceptDate: '2026-12-18', plan: asset('plan'), brief: 'Development of a 2-story contemporary residential villa with open living, terrace, and seismic-resistant structural design.' },
    { id: 'office', title: 'Office Complex Plan', image: asset('office'), created: '2026-12-05', end: '2026-12-12', progress: 100, type: 'Commercial', engineerId: 'priya', brief: 'An adaptable office complex with open workspaces and a glass façade.' },
    { id: 'eco', title: 'Eco-Friendly Home', image: asset('eco'), created: '2026-12-01', end: '2027-08-25', progress: 40, type: 'Residential', status: 'awaiting', engineerId: 'rajesh', brief: 'A compact low-energy home with natural materials and a landscaped courtyard.' },
    { id: 'courtyard', title: 'Courtyard Residence', image: asset('contemporary'), created: '2026-11-20', end: '2027-07-16', progress: 25, type: 'Residential', engineerId: 'neha', brief: 'A brick residence arranged around a shaded central courtyard.' },
    { id: 'studio-fitout', title: 'Minimalist Studio Fit-out', image: asset('minimalist'), created: '2026-11-12', end: '2027-05-30', progress: 55, type: 'Renovation', engineerId: 'ananya', brief: 'A renovation concept for a light-filled creative studio.' },
    { id: 'garden', title: 'Garden Annex Plan', image: asset('eco'), created: '2026-10-24', end: '2026-11-21', progress: 100, type: 'Residential', engineerId: 'arun', brief: 'A garden annex designed for guests and flexible work.' },
  ] as Project[],
}

type Dashboard = typeof seed
type Panel = { kind: 'settings' | 'quick' | 'project' | 'notifications' | 'engineer-profile'; index?: number; id?: string }
type Section = 'Identity' | 'Hero' | 'Navigation' | 'Sections' | 'Theme'
type CopyKey = { [K in keyof Dashboard]: Dashboard[K] extends string ? K : never }[keyof Dashboard]
const today = () => new Date().toLocaleDateString('sv-SE')
const blankProject = (): Project => ({ id: '', title: '', image: '', created: today(), end: '', progress: 0, type: 'Residential' })
const dateLabel = (date: string) => date ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${date}T12:00:00`)) : 'Not set'
const outputImage = (url: string) => url.trim()

function initialDashboardData(): Dashboard {
  let name = seed.name
  try {
    const saved = JSON.parse(localStorage.getItem('civime_user') ?? 'null')
    const savedName = typeof saved?.full_name === 'string' ? saved.full_name : saved?.name
    if (typeof savedName === 'string' && savedName.trim()) name = savedName.trim()
  } catch {
    // Use the sample name when saved account data is unavailable.
  }
  const firstName = name.trim().split(/\s+/)[0] || 'Customer'
  const initials = name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase() || 'C'
  return { ...seed, name, initials, greeting: `Hello ${firstName}! ` }
}

function Photo({ src, className = '', fallback = true }: { src: string; className?: string; fallback?: boolean }) {
  const [failed, setFailed] = useState('')
  if (!src || src === failed) return fallback ? <div className={`grid place-items-center bg-[#e0ddd0] text-forest ${className}`} role="img" aria-label="No image available"><Icon name="home" size={35} /></div> : null
  return <img src={src} alt="" className={`object-cover ${className}`} onError={() => setFailed(src)} />
}

function Field({ label, value, onChange, type = 'text', multiline = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; multiline?: boolean }) {
  const common = { value, onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value), className: 'min-h-11 w-full rounded-lg border border-[#b9b9aa] bg-white px-3 py-2 text-[15px] text-[#18251f]' }
  return <label className="grid min-w-0 gap-1 text-sm font-semibold">{label}{multiline ? <textarea rows={2} {...common} /> : <input type={type} {...common} />}</label>
}

function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (s: string) => void }) {
  return <div className="grid min-w-0 gap-2">
    <Field label={label} value={value.startsWith('data:') ? '' : value} onChange={(url) => onChange(outputImage(url))} type="text" />
    <div className="flex items-center gap-3">
      {value && <Photo src={value} className="size-12 rounded-md" />}
      <label className="flex min-h-11 min-w-0 flex-wrap items-center gap-2 text-sm font-semibold">Upload image<input aria-label={`Upload ${label.toLowerCase()}`} type="file" accept="image/*" className="w-full max-w-56 text-sm file:min-h-11 file:mr-2 file:rounded-md file:bg-[#e5e9df] file:px-2" onChange={e => {
        const file = e.target.files?.[0]
        if (file) { const reader = new FileReader(); reader.onload = () => onChange(String(reader.result)); reader.readAsDataURL(file) }
      }} /></label>
      {value && <button type="button" className="min-h-11 shrink-0 px-1 text-sm underline" onClick={() => onChange('')}>Clear</button>}
    </div>
  </div>
}

function IconField({ value, onChange }: { value: IconName; onChange: (icon: IconName) => void }) {
  return <label className="grid gap-1 text-sm font-semibold">Icon<select value={value} onChange={e => onChange(e.target.value as IconName)} className="min-h-11 rounded-lg border border-[#b9b9aa] bg-white px-3">{icons.map((icon, i) => <option key={icon} value={icon}>{iconLabels[i]}</option>)}</select></label>
}

const pill = 'inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-forest px-6 font-bold text-white'
const softButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-paper px-4 text-sm font-bold'
const sectionNames: Section[] = ['Identity', 'Hero', 'Navigation', 'Sections', 'Theme']
const pages = {
  dashboard: { path: '/customer/dashboard', heading: 'dashboard-heading', title: 'CIVIME', nav: 0 },
  profile: { path: '/customer/profile', heading: 'profile-heading', title: 'My Profile | CIVIME', nav: -1 },
  studio: { path: '/customer/design-studio', heading: 'studio-heading', title: 'AI Design Studio | CIVIME', nav: 1 },
  directory: { path: '/customer/engineers', heading: 'directory-heading', title: 'Expert Directory | CIVIME', nav: 2 },
  community: { path: '/customer/community', heading: 'community-heading', title: 'Community | CIVIME', nav: 3 },
  explore: { path: '/customer/community/explore', heading: 'explore-heading', title: 'Explore Projects | CIVIME', nav: 3 },
  workspace: { path: '/customer/projects', heading: 'workspace-heading', title: 'Project Workspace | CIVIME', nav: 4 },
  messages: { path: '/customer/messages', heading: 'messages-heading', title: 'Conversations | CIVIME', nav: 5 },
  support: { path: '/customer/support', heading: 'support-heading', title: 'Connect with CIVIME', nav: 6 },
} as const
type Page = keyof typeof pages
const pageAliases: Record<string, Page> = {
  '/customer/build-design': 'studio',
  '/customer/find-engineers': 'directory',
}
function currentPage(): Page {
  const path = window.location.pathname.replace(/\/$/, '')
  return (Object.keys(pages) as Page[]).find(key => pages[key].path === path) ?? pageAliases[path] ?? 'dashboard'
}

export default function CustomerWorkspace() {
  const routerNavigate = useNavigate()
  const [data, setData] = useState<Dashboard>(initialDashboardData)
  const [account, setAccount] = useState<CivimeUser>(() => readCivimeUser() ?? {})
  const [page, setPage] = useState<Page>(currentPage)
  const compact = page !== 'dashboard'
  const [editing, setEditing] = useState(false)
  const [section, setSection] = useState<Section>('Hero')
  const [panel, setPanel] = useState<Panel | null>(null)
  const [mobileNav, setMobileNav] = useState(false)
  const [menu, setMenu] = useState(false)
  const [unread, setUnread] = useState(true)
  const [project, setProject] = useState<Project>(blankProject)
  const [projectFocus, setProjectFocus] = useState('')
  const [notice, setNotice] = useState('')
  const [recipient, setRecipient] = useState<{ person: Engineer; projectId?: string } | null>(null)
  const [result, setResult] = useState('')
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const dialog = useRef<HTMLDialogElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const set = <K extends keyof Dashboard>(key: K, value: Dashboard[K]) => setData(d => ({ ...d, [key]: value }))

  // Load customer projects from Supabase backend
  useEffect(() => {
    const user = getLoggedInUser()
    if (!user?.id) return
    let cancelled = false

    fetch(`${API_BASE_URL}/api/customer/${user.id}/projects`)
      .then((res) => (res.ok ? res.json() : []))
      .then((list: Project[]) => {
        if (!cancelled && Array.isArray(list) && list.length > 0) {
          setData((current) => ({ ...current, projects: list }))
        }
      })
      .catch((err) => console.error('Failed to load customer projects from backend:', err))

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const modal = dialog.current
    if (panel && modal && !modal.open) modal.showModal()
    else if (panel && modal?.open) { modal.scrollTop = 0; modal.querySelector<HTMLElement>('[aria-label="Close dialog"]')?.focus() }
    if (!panel && modal?.open) { modal.close(); if (trigger.current?.isConnected) trigger.current.focus(); else sectionRef.current?.focus() }
  }, [panel])

  useEffect(() => {
    const onPop = () => { setPage(currentPage()); setPanel(null); setMobileNav(false); setMenu(false) }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => { document.title = pages[page].title }, [page])

  function goToPage(next: Page) {
    if (next !== page) {
      routerNavigate(pages[next].path)
      setPage(next)
      requestAnimationFrame(() => document.getElementById(pages[next].heading)?.focus({ preventScroll: true }))
    }
    setPanel(null)
    setMobileNav(false)
    setMenu(false)
    window.scrollTo(0, 0)
  }

  function open(next: Panel) {
    if (!panel) trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setMenu(false)
    setMobileNav(false)
    setResult('')
    if (next.kind === 'notifications') setUnread(false)
    if (next.kind === 'project') setProject(data.projects.find(p => p.id === next.id) ?? blankProject())
    setPanel(next)
  }
  function settings(tab: Section) { setSection(tab); open({ kind: 'settings' }) }
  function announce(message: string) { setNotice(message); clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setNotice(''), 3200) }
  function contactEngineer(person: Engineer, projectId?: string) { setRecipient({ person, projectId }); goToPage('messages') }
  function saveAccount(next: CivimeUser) {
    setAccount(next)
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(next))
    window.dispatchEvent(new Event('civime-user-change'))
  }
  function action(i: number) {
    const target = (['studio', 'directory', 'workspace', 'messages'] as const)[i]
    if (target) goToPage(target)
  }
  function navigate(i: number) {
    const destination = (['dashboard', 'studio', 'directory', 'community', 'workspace', 'messages', 'support'] as const)[i]
    if (destination) goToPage(destination)
  }

  async function saveDesign(design: Pick<Project, 'title' | 'image' | 'brief' | 'type'>) {
    const user = getLoggedInUser()
    const newDesign: Project = { ...blankProject(), ...design, id: String(Date.now()), status: 'draft' }
    setData(current => ({ ...current, projects: [newDesign, ...current.projects] }))
    setProjectFocus(newDesign.id)
    announce('Design saved to My Projects')

    if (user?.id) {
      try {
        await fetch(`${API_BASE_URL}/api/customer/projects`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...newDesign, customer_id: user.id }),
        })
      } catch (err) {
        console.error('Save design to backend failed:', err)
      }
    }
  }

  async function saveProject(e: FormEvent) {
    e.preventDefault()
    if (!project.title.trim()) return
    const user = getLoggedInUser()
    const clean = { ...project, title: project.title.trim(), id: project.id || String(Date.now()) }

    set('projects', project.id ? data.projects.map(item => item.id === clean.id ? clean : item) : [clean, ...data.projects])
    if (!project.id) setProjectFocus(clean.id)
    setPanel(null)
    announce(project.id ? 'Project updated' : 'Project added')

    if (user?.id) {
      try {
        if (project.id) {
          await fetch(`${API_BASE_URL}/api/customer/projects/${clean.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(clean),
          })
        } else {
          await fetch(`${API_BASE_URL}/api/customer/projects`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...clean, customer_id: user.id }),
          })
        }
      } catch (err) {
        console.error('Save project to backend failed:', err)
      }
    }
  }

  function editChip(label: string, onClick: () => void, className = 'right-3 top-3') {
    return editing && <button type="button" aria-label={`Edit ${label}`} onClick={onClick} className={`absolute z-20 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#a63706] px-3 text-sm font-bold text-white shadow-md ${className}`}><Icon name="edit" size={15} />{label}</button>
  }
  const copyField = (label: string, key: CopyKey, multiline = false) => <Field key={key} label={label} value={data[key]} onChange={value => set(key, value)} multiline={multiline} />
  const imageField = (label: string, key: CopyKey) => <ImageField label={label} value={data[key]} onChange={value => set(key, value)} />
  const theme = {
    '--color-forest': data.forest,
    '--color-paper': data.paper,
    '--color-rust': data.rust,
    '--color-ink': data.ink,
    '--font-sans': '"DM Sans", Inter, Arial, sans-serif',
    '--font-display': '"Playfair Display", "DM Serif Display", Georgia, serif',
  } as CSSProperties

  function projectCard(p: Project) {
    const status = statusOf(p)
    const complete = status === 'complete'
    return <article key={p.id} className="relative grid min-w-0 grid-cols-[minmax(94px,37%)_1fr] gap-4 rounded-[13px] border border-line/80 bg-[#fffdf7]/30 p-3 shadow-[0_3px_9px_#30291b12]">
      <div className="relative min-w-0 self-stretch">
        <Photo src={p.image} className="h-32 w-full rounded-lg" />
        <span className="absolute left-2 top-0 flex max-w-[calc(100%-8px)] items-center gap-1 rounded-full bg-[#557d6d] py-0.5 pl-0.5 pr-2 text-xs leading-5 font-bold text-white"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#067044] text-white">{complete ? <Icon name="check" size={13} /> : <span className="size-2 rounded-full bg-[#ffe885]" />}</span><span className="truncate">{complete ? data.doneStatus : status === 'progress' ? data.newStatus : statusLabels[status]}</span></span>
      </div>
      <div className="flex min-w-0 flex-col py-1">
        <h3 className="pr-8 leading-snug font-bold text-[#0a1111]">{p.title}</h3>
        <button type="button" aria-label={`Edit ${p.title}`} title="Edit project" onClick={() => open({ kind: 'project', id: p.id })} className="absolute top-1 right-1 grid size-11 place-items-center rounded-full hover:bg-[#e9e4d8]"><Icon name={editing ? 'edit' : 'more'} size={18} /></button>
        <p className="mt-1 text-sm text-[#4d514f]">{data.createdLabel} {dateLabel(p.created)}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-2">
          <div role="progressbar" aria-label={`${p.title} progress`} aria-valuenow={p.progress} className="h-[6px] min-w-[43px] flex-1 rounded-full bg-[#dedbd0]"><div className="h-full rounded-full bg-forest" style={{ width: `${p.progress}%` }} /></div>
          <span className="text-xs">{p.progress}% {data.progressLabel}</span>
        </div>
        <p className="mt-3 flex items-center gap-2 text-[13px] leading-snug"><Icon name="calendar" size={15} /><span>{complete ? data.completedLabel : data.dueLabel} {dateLabel(p.end)}</span></p>
      </div>
    </article>
  }

  return <div style={theme} className="min-h-screen bg-paper text-[#151c1b]">
    {mobileNav && <button type="button" aria-label="Close navigation" className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setMobileNav(false)} />}
    <aside id="sidebar" className={`fixed inset-y-0 left-0 z-40 overflow-x-hidden overflow-y-auto border-r border-white/15 bg-forest bg-[radial-gradient(ellipse_at_0%_20%,#ffffff0b,transparent_62%)] text-[#fffdf5] ${compact ? 'w-[144px] xl:w-[122px]' : 'w-[179px]'} ${mobileNav ? 'block' : 'hidden'} lg:block`}>
      <button aria-label={data.brand || 'Dashboard'} onClick={() => editing ? settings('Identity') : navigate(0)} className={`flex min-h-[45px] max-w-[145px] items-center text-left text-[22px] leading-none font-bold tracking-[-.05em] ${compact ? 'mt-1 ml-3' : 'mt-[18px] ml-[20px]'}`}>
        {data.logo ? <Photo src={data.logo} className={`${compact ? 'w-[84px]' : 'w-[112px]'} h-[45px] shrink-0 object-contain!`} /> : <span className="break-all">{data.brand}</span>}
      </button>
      {!compact && editChip('Navigation', () => settings('Navigation'), 'right-2 top-[67px]')}
      <nav aria-label="Dashboard navigation" className={`relative z-10 grid ${compact ? 'mx-1.5 mt-[20px] gap-1' : 'mt-[42px] mr-[9px] gap-[7px]'}`}>
        {data.nav.map((item, i) => <button type="button" key={i} aria-current={i === pages[page].nav ? 'page' : undefined} onClick={() => editing && !(compact && i === 0) ? settings('Navigation') : navigate(i)} className={`relative flex items-center text-left leading-[1.35] whitespace-pre-line ${compact ? `min-h-11 gap-2 rounded-md px-1.5 py-1.5 text-[13px] ${i === pages[page].nav ? 'bg-[#f0e7d4] font-bold text-ink [&>svg]:text-rust' : 'hover:bg-white/10'}` : `min-h-[54px] gap-3 rounded-r-[17px] py-2 pr-1 pl-[22px] text-[13px] hover:bg-white/10 ${i === 0 ? 'border border-[#e4ddc344] bg-[#142e2544] font-bold before:absolute before:inset-y-0 before:left-0 before:w-[5px] before:bg-[#f1e5cf]' : ''}`}`}><Icon name={item.icon} size={compact ? 17 : 24} /><span>{item.title}</span></button>)}
      </nav>
      {data.sidebarImage ? <Photo src={data.sidebarImage} className="pointer-events-none absolute bottom-[19%] h-[25%] w-full [@media(max-height:730px)]:hidden" /> : <Blueprint className={`pointer-events-none absolute bottom-[19%] left-[-6px] text-[#d9ceaa]/40 [@media(max-height:730px)]:hidden ${compact ? 'w-[139px]' : 'w-[190px]'}`} />}
      <div className={`absolute right-2 bottom-[6.7%] font-display leading-[1.3] text-[#fff9e9] before:absolute before:top-0 before:left-0 before:h-px before:bg-[#eaddbc]/80 [@media(max-height:620px)]:hidden ${compact ? 'left-[15px] pt-4 text-sm before:w-[70px]' : 'left-[26px] pt-6 text-[18px] before:w-[100px]'}`}>
        <p className="whitespace-pre-line italic">{data.tagline}{' '}<strong className="font-sans text-[#ff965d] not-italic">{data.taglineAccent}</strong></p>
      </div>
    </aside>

    <main className={compact ? 'lg:ml-[144px] xl:ml-[122px]' : 'lg:ml-[179px]'}>
      <header className={`relative z-30 flex items-center justify-between gap-2 border-b border-[#e9e4d9] px-4 ${compact ? 'h-11' : 'h-[57px] sm:px-7'}`}>
        <button type="button" aria-label="Open navigation" aria-expanded={mobileNav} aria-controls="sidebar" onClick={() => setMobileNav(v => !v)} className="grid size-11 place-items-center rounded-full text-ink hover:bg-white/80 lg:invisible"><Icon name="menu" /></button>
        <div className="flex items-center gap-1 sm:gap-3">
          {editing && <><button type="button" onClick={() => settings('Hero')} className={softButton}>Settings</button><button type="button" onClick={() => { setEditing(false); announce('Editing finished for this preview') }} className={`${pill} px-4 text-sm`}>Done</button></>}
          <button type="button" aria-label={unread ? 'Notifications, unread' : 'Notifications'} onClick={() => open({ kind: 'notifications' })} className="relative grid size-11 place-items-center rounded-full hover:bg-white/80"><Icon name="bell" size={23} />{unread && <span className="absolute top-2 right-2 size-[10px] rounded-full bg-[#d7371c]" />}</button>
          <div className="relative">
            <button type="button" aria-label={`Profile menu for ${data.name}`} aria-expanded={menu} aria-controls="profile-menu" onKeyDown={e => { if (e.key === 'Escape') setMenu(false) }} onClick={() => setMenu(v => !v)} className="flex min-h-11 items-center gap-2 rounded-full px-1 text-sm font-bold whitespace-nowrap"><span className="grid min-h-[30px] min-w-[30px] place-items-center rounded-full bg-forest px-1 text-base font-medium text-white">{data.initials}</span><span className="hidden max-w-40 truncate sm:inline">{data.name}</span><Icon name="down" size={14} /></button>
            {menu && <div id="profile-menu" className="absolute top-full right-0 z-40 grid w-52 rounded-xl border border-line bg-paper p-2 shadow-xl" onKeyDown={e => { if (e.key === 'Escape') { setMenu(false); e.currentTarget.parentElement?.querySelector('button')?.focus() } }}>
              <button type="button" className="flex min-h-11 items-center rounded-lg px-3 text-left text-sm font-bold hover:bg-white" onClick={() => goToPage('profile')}>My Profile</button>
              <button type="button" className="flex min-h-11 items-center rounded-lg px-3 text-left text-sm font-bold text-[#992f12] hover:bg-white" onClick={() => { localStorage.removeItem(USER_STORAGE_KEY); routerNavigate('/login', { replace: true }) }}>Log out</button>
            </div>}
          </div>
        </div>
      </header>

      <div hidden={page !== 'profile'}>
        <AccountProfile user={account} engineer={false} onSave={saveAccount} />
      </div>

      <DesignStudio active={page === 'studio'} onSave={saveDesign} onConnect={() => goToPage('directory')} />
      <EngineerDirectory active={page === 'directory'} onProfile={person => open({ kind: 'engineer-profile', id: person.id })} onContact={contactEngineer} />
      <Community page={page === 'community' || page === 'explore' ? page : null} onExplore={() => goToPage('explore')} onBack={() => goToPage('community')} onProfile={id => open({ kind: 'engineer-profile', id })} />
      <ProjectWorkspace active={page === 'workspace'} projects={data.projects} focusId={projectFocus} onCreate={() => open({ kind: 'project' })} onEdit={id => open({ kind: 'project', id })} onContact={contactEngineer} />
      <Communications active={page === 'messages'} projects={data.projects} recipient={recipient} onProfile={person => open({ kind: 'engineer-profile', id: person.id })} onProject={id => { setProjectFocus(id); goToPage('workspace') }} />
      <SupportPage active={page === 'support'} />
      <div hidden={compact}>
      <section className="relative isolate min-h-[295px] overflow-hidden bg-[#f1ebdc]">
        <Photo src={data.hero} className="absolute inset-y-0 right-0 h-full w-full object-[center_54%] sm:w-[81%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#f7f2e7_0%,#f7f2e7_46%,#f7f2e7bb_72%,#f7f2e777_100%)] sm:hidden" />
        <svg aria-hidden="true" viewBox="0 0 1357 295" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block">
          <defs><linearGradient id="hero-wash"><stop stopColor={data.paper} /><stop offset=".53" stopColor={data.paper} stopOpacity=".98" /><stop offset="1" stopColor={data.paper} stopOpacity=".82" /></linearGradient></defs>
          <path d="M0 0H672C565 34 599 246 533 295H0Z" fill="url(#hero-wash)" /><path d="M672 0C565 34 599 246 533 295" fill="none" stroke={data.paper} strokeWidth="8" strokeOpacity=".9" />
        </svg>
        <div className="relative w-full px-6 pt-[46px] pb-8 sm:w-[62%] sm:px-0 sm:pl-[5%] xl:w-[54%]">
          <p className="flex items-center gap-3 text-[15px] font-bold tracking-[.025em] text-rust before:h-0.5 before:w-[25px] before:shrink-0 before:bg-[#e95b13]">{data.welcome}</p>
          <h1 id="dashboard-heading" tabIndex={-1} className="mt-1 font-display text-[clamp(2.35rem,4.12vw,4.05rem)] leading-[1.13] font-bold tracking-[-.028em] text-forest">{data.greeting}</h1>
          <p className="mt-2.5 max-w-[480px] text-[17px] leading-[1.32] whitespace-pre-line text-[#222826] lg:text-[19px]">{data.intro}</p>
          <button type="button" className={`${pill} mt-5`} onClick={() => editing ? settings('Hero') : open({ kind: 'project' })}>{data.start}<Icon name="arrow" size={17} /></button>
        </div>
        {editChip('Hero', () => settings('Hero'))}
      </section>

      <div className="mx-auto max-w-[1720px] px-4 pt-[17px] pb-10 sm:px-[2.8%]">
        <section aria-labelledby="quick-heading">
          <div className="relative flex items-center gap-3"><h2 id="quick-heading" className="flex items-center gap-[11px] font-display text-[23px] font-bold tracking-[-.025em] text-ink before:h-0.5 before:w-4 before:bg-[#e95b13]">{data.quickTitle}</h2>{editing && <button className={softButton} onClick={() => settings('Sections')}>Edit headings</button>}</div>
          <div className="mt-[3px] grid grid-cols-1 gap-[15px] sm:mx-[10px] sm:grid-cols-2 xl:grid-cols-4">
            {data.actions.map((item, i) => <article key={i} className="relative isolate min-h-[173px] min-w-0 overflow-hidden rounded-[12px] border border-line/85 bg-paper shadow-[0_4px_10px_#372b1813]">
              {item.image ? <Photo src={item.image} className={`absolute inset-y-0 right-0 h-full w-[72%] ${i === 1 ? 'object-[74%_50%]' : 'object-[65%_46%]'}`} /> : i === 0 ? <Blueprint className="absolute right-[-17px] bottom-[-59px] h-[230px] w-[205px] text-[#535d4a]/70" /> : null}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-paper)_0%,var(--color-paper)_30%,color-mix(in_srgb,var(--color-paper)_91%,transparent)_52%,color-mix(in_srgb,var(--color-paper)_45%,transparent)_78%,transparent_100%)]" />
              <button type="button" onClick={() => editing ? open({ kind: 'quick', index: i }) : action(i)} className="relative flex min-h-[171px] w-full flex-col items-start px-4 pt-[15px] pr-9 pb-[15px] text-left outline-offset-[-3px]!">
                <span className="mb-2 grid size-[42px] place-items-center rounded-full bg-[#f7dbc1] text-rust"><Icon name={item.icon} size={22} /></span>
                <h3 className="font-display text-[20px] leading-[1.07] font-bold tracking-[-.025em] whitespace-pre-line text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-[1.18] whitespace-pre-line text-[#4e5350]">{item.copy}</p>
                <span className="absolute right-2 bottom-2 grid size-[37px] place-items-center rounded-full bg-[#fdf9ef] text-ink shadow-sm"><Icon name={editing ? 'edit' : 'arrow'} size={16} /></span>
              </button>
            </article>)}
          </div>
        </section>

        <section aria-labelledby="project-heading" ref={sectionRef} tabIndex={-1} className="mt-[21px] border-t border-[#ebe7dd] pt-1">
          <div className="flex min-h-[43px] items-center justify-between gap-2 sm:pr-[10px]">
            <h2 id="project-heading" className="flex items-center gap-[11px] font-display text-[22px] leading-tight font-bold tracking-[-.025em] text-ink before:h-0.5 before:w-4 before:shrink-0 before:bg-[#e95b13]">{data.projectsTitle}</h2>
            <button type="button" onClick={() => goToPage('workspace')} className={`${softButton} bg-[#fffcf4]/40 shadow-sm`}><span>{data.all}</span><Icon name="arrow" size={15} /></button>
          </div>
          <div className="mt-1 grid gap-3 sm:mx-[10px] md:grid-cols-2 xl:grid-cols-3">
            {data.projects.slice(0, 3).map(projectCard)}
            {!data.projects.length && <p className="p-3 text-sm">No projects yet. Use “{data.start}” to add one.</p>}
          </div>
        </section>

        <section className="relative isolate mt-[41px] flex min-h-[136px] flex-col justify-center gap-3 overflow-hidden rounded-[15px] border border-[#d8cfbd] bg-[#f5efe3] px-5 py-5 sm:flex-row sm:items-center sm:justify-start sm:pl-[25%]">
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[29%] sm:block">
            <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 380 136" className="absolute inset-0 h-full w-full"><path d="M0 7H173C307 7 280 117 380 136H0Z" fill="#b5baa9" /><path d="M0 14H163C294 14 281 113 324 136H0Z" fill={data.forest} /></svg>
            <Photo src={data.supportImage} className="absolute top-2 left-0 h-[calc(100%-8px)] w-[86%] object-[center_57%] [clip-path:polygon(0_0,66%_0,77%_14%,83%_32%,88%_60%,95%_85%,100%_100%,0_100%)]" />
          </div>
          {data.skylineImage ? <Photo src={data.skylineImage} className="pointer-events-none absolute right-0 bottom-0 hidden h-full w-[29%] opacity-45 md:block" /> : <Blueprint skyline className="pointer-events-none absolute right-[-5px] bottom-[-4px] hidden w-[29%] text-[#ad9e83]/50 md:block" />}
          <div className="relative z-10 max-w-[375px] border-l-2 border-rust pl-4">
            <h2 className="font-display text-[26px] leading-none font-bold tracking-[-.03em] text-ink">{data.supportTitle}</h2>
            <p className="mt-2 text-sm leading-snug">{data.supportCopy}</p>
          </div>
          <button type="button" onClick={() => editing ? settings('Sections') : goToPage('support')} className={`${pill} relative z-10 w-fit px-5 text-[13px] sm:ml-5 xl:ml-8`}>{data.supportButton}<Icon name="arrow" size={15} /></button>
          {editChip('Support', () => settings('Sections'))}
        </section>
      </div>
      </div>
    </main>

    {notice && <div role="status" className="pointer-events-none fixed right-4 bottom-4 z-40 max-w-[calc(100%-32px)] rounded-xl bg-forest px-4 py-3 text-sm font-bold text-white shadow-lg">{notice}</div>}
    <dialog ref={dialog} onCancel={e => { e.preventDefault(); setPanel(null) }} onClick={e => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) setPanel(null) } }} aria-labelledby="dialog-title" className="fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%-24px)] max-w-[550px] overflow-auto rounded-2xl border border-line bg-paper p-0 text-[#18251f] shadow-2xl backdrop:bg-[#142b24]/55">
      {panel && renderPanel(panel)}
    </dialog>
  </div>

  function renderPanel(current: Panel) {
    const idx = current.index ?? 0
    const quick = data.actions[idx]
    let title = ''
    let body: ReactNode
    switch (current.kind) {
      case 'settings': {
        title = 'Edit dashboard'
        body = <><p className="text-sm text-[#46544b]">Changes apply immediately and last for this preview session.</p><div className="flex flex-wrap gap-1.5" aria-label="Dashboard settings">
          {sectionNames.map(tab => <button type="button" key={tab} aria-pressed={section === tab} onClick={() => setSection(tab)} className={`${softButton} ${section === tab ? 'bg-forest! text-white' : ''}`}>{tab}</button>)}
        </div>
        {section === 'Identity' && <>{copyField('Brand name', 'brand')}{imageField('Logo image URL', 'logo')}{copyField('Profile name', 'name')}{copyField('Avatar initials', 'initials')}{copyField('Sidebar tagline', 'tagline', true)}{copyField('Tagline accent', 'taglineAccent')}{imageField('Sidebar illustration URL', 'sidebarImage')}</>}
        {section === 'Hero' && <>{copyField('Eyebrow text', 'welcome')}{copyField('Headline', 'greeting')}{copyField('Introduction', 'intro', true)}{copyField('Button label', 'start')}{imageField('Hero image URL', 'hero')}</>}
        {section === 'Navigation' && data.nav.map((item, i) => <div className="grid grid-cols-[1fr_minmax(105px,28%)] gap-2" key={i}><Field label={`Item ${i + 1} label`} value={item.title} multiline onChange={title => set('nav', data.nav.map((entry, j) => i === j ? { ...entry, title } : entry))} /><IconField value={item.icon} onChange={icon => set('nav', data.nav.map((entry, j) => i === j ? { ...entry, icon } : entry))} /></div>)}
        {section === 'Sections' && <>{copyField('Quick actions heading', 'quickTitle')}{copyField('Projects heading', 'projectsTitle')}{copyField('View all button', 'all')}{copyField('In-progress badge', 'newStatus')}{copyField('Completed badge', 'doneStatus')}{copyField('Created date label', 'createdLabel')}{copyField('Due date label', 'dueLabel')}{copyField('Completion date label', 'completedLabel')}{copyField('Progress label', 'progressLabel')}{copyField('Support heading', 'supportTitle')}{copyField('Support description', 'supportCopy', true)}{copyField('Support button', 'supportButton')}{imageField('Support image URL', 'supportImage')}{imageField('Support illustration URL', 'skylineImage')}{copyField('Notifications heading', 'notificationsTitle')}{copyField('Notifications message', 'notificationsCopy')}</>}
        {section === 'Theme' && <div className="grid grid-cols-2 gap-4">{([['Forest', 'forest'], ['Canvas', 'paper'], ['Accent', 'rust'], ['Heading', 'ink']] as const).map(([label, key]) => <Field key={key} label={label} type="color" value={data[key]} onChange={value => set(key, value)} />)}</div>}
        </>
        break
      }
      case 'quick': {
        title = 'Edit quick action'
        const update = (patch: Partial<typeof quick>) => set('actions', data.actions.map((item, i) => i === idx ? { ...item, ...patch } : item))
        body = <><Field label="Card title" value={quick.title} onChange={title => update({ title })} multiline /><Field label="Description" value={quick.copy} onChange={copy => update({ copy })} multiline /><IconField value={quick.icon} onChange={icon => update({ icon })} /><ImageField label="Card image URL" value={quick.image} onChange={image => update({ image })} /></>
        break
      }
      case 'project':
        title = project.id ? 'Edit project' : 'Start a project'
        body = <form onSubmit={saveProject} className="grid gap-4">
          <label className="grid gap-1 text-sm font-semibold">Project name<input required value={project.title} onChange={e => setProject({ ...project, title: e.target.value })} className="min-h-11 rounded-lg border border-[#b9b9aa] bg-white px-3" /></label>
          <Field label="Design brief" value={project.brief ?? ''} onChange={brief => setProject({ ...project, brief })} multiline />
          <div className="grid gap-3 min-[400px]:grid-cols-2">
            <label className="grid gap-1 text-sm font-semibold">Project type<select value={project.type ?? 'Residential'} onChange={e => setProject({ ...project, type: e.target.value as Project['type'] })} className="min-h-11 rounded-lg border border-[#b9b9aa] bg-white px-3">{projectTypes.map(type => <option key={type}>{type}</option>)}</select></label>
            <label className="grid gap-1 text-sm font-semibold">Status<select value={statusOf(project)} onChange={e => { const status = e.target.value as Status; setProject({ ...project, status, progress: status === 'complete' ? 100 : project.progress === 100 ? 0 : project.progress }) }} className="min-h-11 rounded-lg border border-[#b9b9aa] bg-white px-3">{Object.entries(statusLabels).map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select></label>
          </div>
          <label className="grid gap-1 text-sm font-semibold">Assigned engineer<select value={project.engineerId ?? ''} onChange={e => setProject({ ...project, engineerId: e.target.value })} className="min-h-11 rounded-lg border border-[#b9b9aa] bg-white px-3"><option value="">Unassigned</option>{engineers.map(person => <option key={person.id} value={person.id}>{person.name}</option>)}</select></label>
          <ImageField label="Project image URL" value={project.image} onChange={image => setProject({ ...project, image })} />
          <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2"><Field label="Created date" type="date" value={project.created} onChange={created => setProject({ ...project, created })} /><Field label={project.progress === 100 ? 'Completion date' : 'Due date'} type="date" value={project.end} onChange={end => setProject({ ...project, end })} /></div>
          <label className="grid gap-1 text-sm font-semibold">Progress: {project.progress}% <input type="range" min={0} max={100} value={project.progress} onChange={e => { const progress = Number(e.target.value); setProject({ ...project, progress, status: progress === 100 ? 'complete' : project.status === 'complete' ? 'progress' : project.status }) }} className="min-h-11 accent-forest" /></label>
          <div className="flex flex-wrap justify-between gap-2">
            {project.id && <button type="button" className={`${softButton} text-[#992f12]`} onClick={async () => {
              if (result !== 'delete') { setResult('delete'); return }
              try {
                await fetch(`${API_BASE_URL}/api/customer/projects/${project.id}`, { method: 'DELETE' })
              } catch (err) {
                console.error('Delete project backend error:', err)
              }
              set('projects', data.projects.filter(p => p.id !== project.id))
              setPanel(null)
              announce('Project deleted')
            }}>{result === 'delete' ? 'Confirm deletion' : 'Delete project'}</button>}
            <button type="submit" className={`${pill} ml-auto text-sm`}>{project.id ? 'Save project' : 'Create project'}</button>
          </div>
        </form>
        break
      case 'notifications':
        title = data.notificationsTitle
        body = <p className="text-sm">{data.notificationsCopy}</p>
        break
      case 'engineer-profile': {
        const person = engineers.find(entry => entry.id === current.id)
        title = person?.name ?? 'Engineer Profile'
        body = person ? <EngineerProfile person={person} onContact={contactEngineer} /> : <p className="text-sm">Profile unavailable.</p>
        break
      }
    }
    return <><header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-paper py-2 pr-3 pl-5"><h2 id="dialog-title" className="font-display text-2xl font-bold text-ink">{title}</h2><button type="button" onClick={() => setPanel(null)} aria-label="Close dialog" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-white"><Icon name="close" size={20} /></button></header><div className="grid gap-4 p-5">{body}</div></>
  }
}
