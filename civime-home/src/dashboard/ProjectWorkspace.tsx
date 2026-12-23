import { useEffect, useRef, useState } from 'react'
import { engineers } from './EngineerDirectory'
import type { Engineer } from './EngineerDirectory'

export const projectTypes = ['Residential', 'Commercial', 'Renovation', 'Industrial / Other'] as const
export const statusLabels = { progress: 'In Progress', complete: 'Completed', awaiting: 'Awaiting Action', draft: 'Draft' } as const
export type Status = keyof typeof statusLabels
export type Project = {
  id: string; title: string; image: string; created: string; end: string; progress: number
  type?: typeof projectTypes[number]; status?: Status; engineerId?: string; brief?: string; conceptDate?: string; plan?: string
}
export const statusOf = (project: Project): Status => project.progress === 100 ? 'complete' : project.status === 'awaiting' || project.status === 'draft' ? project.status : 'progress'
const statusColors: Record<Status, string> = { progress: 'bg-[#d6efdc] text-[#21513d]', complete: 'bg-[#dfebf8] text-[#234c6d]', awaiting: 'bg-[#f9e8c0] text-[#744609]', draft: 'bg-[#eae5d9] text-[#51473c]' }
const dateLabel = (date: string) => date ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${date}T12:00:00`)) : 'Not set'
const panel = 'rounded-[9px] border border-[#ded4c1] bg-[#fbf8ef]/80 shadow-[0_1px_3px_#36200b14]'
const solid = 'inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-forest px-3 text-center text-sm font-bold text-white hover:bg-ink'
const icons = { plus: 'M12 5v14M5 12h14', folder: 'M3 6h7l2 2h9v12H3zm0 0V4h7l2 2h7v2', dot: 'M12 12h.01', check: 'm5 12 4 4L19 6', complete: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-15 0 3 3 6-6', clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-5v5l4 2', search: 'M21 21l-5-5M3 10a7 7 0 1 1 14 0 7 7 0 0 1-14 0Z', calendar: 'M3 5h18v16H3zM3 9h18M8 3v4m8-4v4', more: 'M12 5h.01M12 12h.01M12 19h.01', arrow: 'M4 12h15m-6-6 6 6-6 6', file: 'M5 2h9l5 5v15H5zM14 2v6h5M8 13h8m-8 4h8' }
function Icon({ name, size = 18 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={name === 'dot' ? 13 : name === 'more' ? 3 : 1.6} strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]} /></svg>
}

function Picture({ src, className }: { src: string; className: string }) {
  const [failed, setFailed] = useState('')
  return !src || failed === src
    ? <div className={`grid place-items-center bg-[#e0e4d6] text-forest ${className}`} role="img" aria-label="No image available"><Icon name="folder" size={24} /></div>
    : <img alt="" src={src} className={`object-cover ${className}`} onError={() => setFailed(src)} />
}

function Avatar({ person, large = false }: { person: Engineer; large?: boolean }) {
  const size = large ? 'size-8' : 'size-5'
  return ['vikram', 'ananya'].includes(person.id) ? <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full bg-[#e0e4d6] text-xs text-forest ${size}`}>{person.name[0]}</span> : <Picture src={`/civime/dashboard/${person.id}.webp`} className={`shrink-0 rounded-full object-[center_24%] ${size}`} />
}

const milestones = ['Concept Approved', 'Structural Drafting', 'Municipal Permits', 'Site Execution Planning']
function Timeline({ project }: { project: Project }) {
  const status = statusOf(project)
  const current = project.progress >= 85 ? 3 : project.progress >= 75 ? 2 : project.progress >= 25 ? 1 : 0
  return <section className="border-t border-[#e2d8c5] py-3">
    <h3 className="mb-1.5 text-sm font-bold">Project Progress Timeline</h3>
    <ol>{milestones.map((name, i) => {
      const done = status === 'complete' || (status !== 'draft' && i < current)
      const active = i === current && status !== 'draft' && status !== 'complete'
      return <li key={name} className="relative flex min-h-6 items-center gap-2 text-sm not-last:before:absolute not-last:before:top-4 not-last:before:left-[6px] not-last:before:h-[calc(100%-5px)] not-last:before:w-px not-last:before:bg-[#bdc8ba]">
        <span className={`relative grid size-[13px] shrink-0 place-items-center rounded-full border-2 ${done ? 'border-[#2c835d] bg-[#2c835d] text-white' : active ? 'border-forest bg-forest' : 'border-[#cfc5b3] bg-[#fbf8ef]'}`}>{done && <Icon name="check" size={9} />}</span>
        <span className={active ? 'font-bold' : ''}>{name}</span>
        <span className={`ml-auto text-right ${active ? 'font-bold text-forest' : 'text-[#514d43]'}`}>{done ? (i === 0 && project.conceptDate ? dateLabel(project.conceptDate) : status === 'complete' ? 'Completed' : '') : active ? (status === 'awaiting' ? 'Awaiting Action' : 'In Progress') : i === 2 && status === 'progress' ? 'Pending Review' : ''}</span>
      </li>
    })}</ol>
  </section>
}

function Files({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false)
  const files = [
    ...(project.plan ? [{ title: 'Floor plan reference', format: 'WEBP image', url: project.plan, name: 'floor-plan-reference.webp' }] : []),
    ...(project.brief ? [{ title: 'Project brief', format: 'Text document', url: `data:text/plain;charset=utf-8,${encodeURIComponent(`${project.title}\n\n${project.brief}`)}`, name: 'project-brief.txt' }] : []),
    ...(project.image ? [{ title: 'Project cover image', format: 'Image', url: project.image, name: 'project-cover' }] : []),
  ]
  return <section className="border-t border-[#e2d8c5] py-2.5">
    <h3 className="text-sm font-bold">Related Design Files</h3>
    {files.length ? <div id="project-files" className="grid grid-cols-1 gap-x-2 min-[420px]:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {files.slice(0, expanded ? files.length : 2).map((file, i) => <a key={file.title} href={file.url} download={file.name} className="flex min-h-11 min-w-0 items-center gap-1.5 rounded-md text-left hover:bg-[#ede8dc]"><span className={`grid size-7 shrink-0 place-items-center rounded-md ${i % 2 ? 'bg-[#e1eaf0] text-[#365b73]' : 'bg-[#f7e1d9] text-[#9b462b]'}`}><Icon name="file" size={16} /></span><span className="min-w-0 text-sm leading-tight">{file.title}<span className="block text-sm text-[#595448]">{file.format}</span></span></a>)}
    </div> : <p className="mt-1 text-sm text-[#514d43]">No design files yet.</p>}
    {files.length > 2 && <button type="button" aria-expanded={expanded} aria-controls="project-files" className="flex min-h-11 items-center text-sm font-bold text-forest hover:underline" onClick={() => setExpanded(v => !v)}>{expanded ? 'Show Fewer Files' : 'View All Files'}</button>}
  </section>
}

function Details({ project, onContact, onEdit }: { project: Project; onContact: (person: Engineer, projectId: string) => void; onEdit: (id: string) => void }) {
  const person = engineers.find(p => p.id === project.engineerId)
  return <>
    <p className="text-sm text-[#514d43]">Selected Project: <strong className="text-[#151c1b]">{project.title}</strong></p>
    <Picture src={project.image} className="mt-2 h-[118px] w-full rounded-lg object-[center_50%]" />
    <h2 className="mt-3 text-[19px] leading-tight font-bold">{project.title}</h2>
    <p className="mt-0.5 text-sm text-[#514d43]">{project.type ?? 'Residential'} · {statusLabels[statusOf(project)]} ({project.progress}%)</p>
    <p className="mt-1.5 mb-3 text-sm leading-snug whitespace-pre-line text-[#433f36]">{project.brief || 'No project description yet.'}</p>
    <Timeline project={project} />
    <Files key={project.id} project={project} />
    <section className="border-t border-[#e2d8c5] pt-2.5">
      <h3 className="text-sm font-bold">Assigned Engineer</h3>
      {person ? <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2"><Avatar person={person} large /><span className="text-sm leading-tight"><strong className="block">{person.name}</strong><span className="block text-[#595448]">{person.role}</span></span></div>
        <button type="button" onClick={() => onContact(person, project.id)} className={solid}>Message Engineer <Icon name="arrow" size={15} /></button>
      </div> : <button type="button" onClick={() => onEdit(project.id)} className="min-h-11 text-sm font-bold text-forest hover:underline">Assign an engineer</button>}
    </section>
  </>
}

type Filter = 'all' | Status
const stats = [
  { key: 'all', label: 'Total Projects', icon: 'folder', tone: 'bg-[#f7dfce] text-[#9d421c]' },
  { key: 'progress', label: 'In Progress', icon: 'dot', tone: 'bg-[#d6efdc] text-[#287957]' },
  { key: 'complete', label: 'Completed', icon: 'complete', tone: 'bg-[#d6efdc] text-[#287957]' },
  { key: 'awaiting', label: 'Awaiting Action', icon: 'clock', tone: 'bg-[#f9e8c0] text-[#855114]' },
] as const
const tabs = [['all', 'All Projects'], ['progress', 'In Progress'], ['complete', 'Completed'], ['draft', 'Drafts']] as const

export default function ProjectWorkspace({ active, projects, focusId, onCreate, onEdit, onContact }: { active: boolean; projects: Project[]; focusId: string; onCreate: () => void; onEdit: (id: string) => void; onContact: (person: Engineer, projectId: string) => void }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('recent')
  const [selectedId, setSelectedId] = useState('villa')
  const details = useRef<HTMLElement>(null)
  useEffect(() => {
    if (focusId) { setSelectedId(focusId); setFilter('all'); setQuery('') }
  }, [active, focusId])
  const counts = { all: projects.length, progress: 0, complete: 0, awaiting: 0, draft: 0 }
  projects.forEach(project => counts[statusOf(project)]++)
  const matches = projects.filter(project => (filter === 'all' || statusOf(project) === filter) && `${project.title} ${project.type ?? ''}`.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => sort === 'name' ? a.title.localeCompare(b.title) : sort === 'progress' ? b.progress - a.progress : b.created.localeCompare(a.created))
  const selected = matches.find(project => project.id === selectedId) ?? matches[0]

  function select(id: string) {
    setSelectedId(id)
    if (!window.matchMedia('(min-width: 1080px)').matches) requestAnimationFrame(() => { details.current?.scrollIntoView({ block: 'start' }); details.current?.focus({ preventScroll: true }) })
  }

  return <div hidden={!active}>
    <div className="mx-auto max-w-[1720px] px-4 pt-8 pb-9 sm:px-[5%]">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold text-rust before:h-px before:w-5 before:bg-current">PROJECT WORKSPACE</p>
          <h1 id="workspace-heading" tabIndex={-1} className="mt-1 font-display text-[clamp(2rem,2.8vw,3.2rem)] leading-[1.12] font-bold tracking-[-.03em] text-forest">Your Projects, All in One Place.</h1>
          <p className="mt-1.5 text-base text-[#47433b]">Keep track of your ideas, plans and ongoing projects.</p>
        </div>
        <button type="button" className={solid} onClick={onCreate}><Icon name="plus" size={16} />Create New Project</button>
      </header>
      <div className="grid items-start gap-6 min-[1080px]:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <section aria-label="Project summary" className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {stats.map(item => <button type="button" key={item.key} onClick={() => setFilter(item.key)} aria-pressed={filter === item.key} className={`${panel} flex min-h-[56px] min-w-0 items-center gap-2.5 px-2.5 py-1.5 text-left hover:bg-[#eeeae0]`}>
              <span className={`grid size-8 shrink-0 place-items-center rounded-md ${item.tone}`}><Icon name={item.icon} size={18} /></span>
              <span className="min-w-0 text-sm leading-tight text-[#514d43]">{item.label}<strong className="block text-lg leading-tight text-[#151c1b]">{counts[item.key]}</strong></span>
            </button>)}
          </section>
          <div className="my-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
            <div role="group" aria-label="Filter by project status" className="flex flex-wrap gap-x-1.5">
              {(filter === 'awaiting' ? [...tabs, ['awaiting', 'Awaiting Action'] as const] : tabs).map(([key, label]) => <button type="button" aria-pressed={filter === key} key={key} onClick={() => setFilter(key)} className="grid min-h-11 items-center rounded-full"><span className={`rounded-full border px-2.5 py-1 text-sm ${filter === key ? 'border-forest bg-forest font-medium text-white' : 'border-[#ded4c1]'}`}>{label}</span></button>)}
            </div>
            <div className="flex min-w-0 flex-wrap gap-2">
              <label className="flex min-h-11 min-w-0 flex-1 items-center gap-1.5 rounded-md border border-[#ded4c1] bg-[#fbf8ef]/80 px-2 focus-within:outline-2 focus-within:outline-forest"><Icon name="search" size={15} /><input type="search" aria-label="Search projects" placeholder="Search projects…" value={query} onChange={e => setQuery(e.target.value)} className="w-full min-w-0 py-1 text-sm focus-visible:outline-none min-[440px]:w-[155px]" /></label>
              <label className="flex items-center"><span className="sr-only">Sort projects</span><select value={sort} onChange={e => setSort(e.target.value)} className="min-h-11 rounded-md border border-[#ded4c1] bg-[#fbf8ef]/80 px-2 text-sm"><option value="recent">Sort by: Recent</option><option value="name">Sort by: Name</option><option value="progress">Sort by: Progress</option></select></label>
            </div>
          </div>
          <section aria-label="Projects" className="grid gap-2.5">
            {matches.map(project => {
              const status = statusOf(project)
              const person = engineers.find(p => p.id === project.engineerId)
              return <article key={project.id} className={`${panel} relative min-w-0`}>
                <button type="button" aria-controls="workspace-project-details" aria-pressed={project.id === selected?.id} className="grid w-full gap-3 rounded-[9px] p-2.5 text-left hover:bg-[#f4efe3] focus-visible:outline-offset-[-2px] sm:grid-cols-[minmax(92px,24%)_minmax(0,1fr)] sm:gap-4" onClick={() => select(project.id)}>
                  <Picture src={project.image} className="h-[118px] w-full rounded-lg sm:h-[110px]" />
                  <div className="min-w-0">
                    <span className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-xs leading-tight font-bold ${statusColors[status]}`}><Icon name={status === 'complete' ? 'check' : 'dot'} size={10} />{statusLabels[status]}</span>
                    <h2 className="mt-1 pr-8 text-lg leading-tight font-bold">{project.title}</h2>
                    <p className="mt-0.5 text-sm text-[#514d43]">{project.type ?? 'Residential'} <span aria-hidden="true" className="px-0.5 text-[#958877]">|</span> Created on {dateLabel(project.created)}</p>
                    <div className="mt-1.5 flex flex-wrap justify-between gap-x-2 text-sm leading-tight"><span className="inline-flex items-center gap-1.5"><Icon name="calendar" size={14} />{status === 'complete' ? 'Completed on' : 'Est. Completion:'} {dateLabel(project.end)}</span><span>{project.progress}% Complete</span></div>
                    <div role="progressbar" aria-label={`${project.title} progress`} aria-valuenow={project.progress} className="mt-1 h-[6px] overflow-hidden rounded-full bg-[#e7e0d3]"><div className={`h-full rounded-full ${status === 'complete' ? 'bg-[#35845e]' : 'bg-forest'}`} style={{ width: `${project.progress}%` }} /></div>
                    <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-sm"><span className="text-[#514d43]">Assigned:</span>{person && <Avatar person={person} />}{person?.name ?? 'Unassigned'}</p>
                  </div>
                </button>
                <button type="button" onClick={() => onEdit(project.id)} aria-label={`Edit ${project.title}`} title="Edit project" className="absolute top-2 right-2 grid size-11 place-items-center rounded-md bg-paper/95 hover:bg-[#eae3d5] sm:bg-transparent"><Icon name="more" size={16} /></button>
              </article>
            })}
            {!matches.length && <div className={`${panel} p-4 text-sm`}><p>{projects.length ? 'No projects match your search or filter.' : 'There are no projects yet.'}</p><button type="button" onClick={projects.length ? () => {setQuery(''); setFilter('all')} : onCreate} className="min-h-11 font-bold text-forest hover:underline">{projects.length ? 'Clear search and filters' : 'Create a project'}</button></div>}
          </section>
        </div>
        <aside id="workspace-project-details" ref={details} tabIndex={-1} aria-label="Selected project details" className={`${panel} min-w-0 p-4 shadow-[0_5px_12px_#36200b16]`}>
          {selected ? <Details project={selected} onContact={onContact} onEdit={onEdit} /> : <p className="text-sm text-[#514d43]">Project details will appear here when a matching project is selected.</p>}
        </aside>
      </div>
    </div>
  </div>
}

