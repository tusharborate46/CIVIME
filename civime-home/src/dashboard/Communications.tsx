import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { engineers } from './EngineerDirectory'
import type { Engineer } from './EngineerDirectory'
import { statusOf } from './ProjectWorkspace'
import type { Project } from './ProjectWorkspace'

const surface = 'rounded-[12px] border border-[#ddd5c4] bg-[#faf9f3]/85 shadow-[0_2px_4px_#36281018]'
const solid = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-forest px-4 text-sm font-semibold text-white hover:bg-ink disabled:opacity-50'
const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#d7cebd] px-3 text-sm font-semibold text-forest hover:bg-[#eeeadf]'
const field = 'min-h-11 w-full min-w-0 rounded-lg border border-[#cfc7b7] bg-transparent px-3 py-2 text-sm font-normal placeholder:text-[#625e54]'
const eyebrow = 'flex items-center gap-3 text-sm font-bold uppercase text-rust before:h-px before:w-7 before:bg-current'
const headline = 'mt-2 font-display text-[clamp(2.5rem,4.3vw,4.25rem)] leading-[1.08] font-bold tracking-[-.045em] text-ink'
const paths = {
  arrow: 'M4 12h15m-6-6 6 6-6 6', plus: 'M12 5v14M5 12h14',
  search: 'M21 21l-5-5M3 10a7 7 0 1 1 14 0 7 7 0 0 1-14 0Z',
  folder: 'M3 6h7l2 2h9v12H3z', close: 'm6 6 12 12M18 6 6 18',
  phone: 'M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 2a12 12 0 0 1-7-7l2-2z',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10h.01',
  file: 'M5 2h9l5 5v15H5zM14 2v6h5M8 13h8m-8 4h8',
  download: 'M12 3v12m-4-4 4 4 4-4M4 15v5h16v-5',
  clip: 'M8 13l6-6a2.5 2.5 0 0 1 4 3L9 19a4 4 0 0 1-6-6L13 3a5 5 0 0 1 7 7L10 20',
  smile: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM8 10h.01m8 0h.01M7 14a6 6 0 0 0 10 0',
  bubbles: 'M17 9a7 7 0 1 1-12-5 7 7 0 0 1 12 5ZM5 14l-2 4 5-2m9-9a7 7 0 0 1 3 11l1 4-5-2a7 7 0 0 1-6-4M10 8v4m0-7h.01',
  tools: 'm14 6 4 4m-7-2 5-5 5 5-5 5M3 17l4 4L19 9M3 4l3-1 13 15-3 3L3 7z',
  bulb: 'M9 18v-2c0-2-4-3-4-7a7 7 0 0 1 14 0c0 4-4 5-4 7v2zm0 3h6m-3-7v-3m-2-1 2 1 2-1',
  headset: 'M3 13v-2a9 9 0 0 1 18 0v5m-18-4h4v7H3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zm18 0h-4v7h4m0-3v3a3 3 0 0 1-3 3h-4',
} as const
function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" className="shrink-0" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

type Attachment = { name: string; url: string; size: string }
type Message = { text: string; date: number; outgoing?: boolean; attachment?: Attachment }
type Thread = { id: string; projectId?: string; label?: string; unread?: boolean; archived?: boolean; messages: Message[] }
const at = (daysAgo: number, hour: number, minute: number) => {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  date.setHours(hour, minute, 0, 0)
  return Math.min(date.getTime(), Date.now())
}
const single = (text: string, days: number): Message[] => [{ text, date: at(days, 11, 20) }]
const seed: Thread[] = [
  { id: 'arun', projectId: 'villa', messages: [
    { text: 'Hello Namya, I have finalized the structural drafting review for the Modern Villa. The cantilever beam calculations have been updated to match the soil report specs.', date: at(0, 10, 38), attachment: { name: 'Structural_Draft_v3.pdf', url: '/civime/dashboard/structural-draft.pdf', size: 'Sample PDF' } },
    { text: 'Thanks Arun! That looks great. Did you also incorporate the terrace load adjustments we discussed on Tuesday?', date: at(0, 10, 40), outgoing: true },
    { text: 'Yes, absolutely. Page 4 of the drafting PDF includes the reinforced slab detailing for the terrace garden and pergola installation.', date: at(0, 10, 42) },
  ] },
  { id: 'priya', projectId: 'office', unread: true, messages: single('Can we review the facade glass specifications tomorrow?', 1) },
  { id: 'rajesh', projectId: 'eco', messages: single('The soil test report is complete and verified.', 4) },
  { id: 'neha', label: 'Site Assessment', messages: single('Happy to schedule a preliminary site visit.', 8) },
]
const filters = ['All Chats', 'Unread', 'Archived'] as const
const timeLabel = (date: number) => new Date(date).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase()
const dayLabel = (date: number) => new Date(date).toDateString() === new Date().toDateString() ? 'Today' : new Date(date).toDateString() === new Date(at(1, 12, 0)).toDateString() ? 'Yesterday' : new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
const lastOf = (thread: Thread) => thread.messages[thread.messages.length - 1]

function Portrait({ person }: { person: Engineer }) {
  const [failed, setFailed] = useState('')
  return failed === person.id || ['vikram', 'ananya'].includes(person.id)
    ? <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e3e9de] text-xs font-bold text-forest">{person.name.split(' ').map(part => part[0]).join('')}</span>
    : <img src={`/civime/dashboard/${person.id}.webp`} alt="" onError={() => setFailed(person.id)} className="size-11 shrink-0 rounded-full object-cover object-[center_26%]" />
}

export default function Communications({ active, projects, recipient, onProfile, onProject }: {
  active: boolean; projects: Project[]; recipient: { person: Engineer; projectId?: string } | null; onProfile: (person: Engineer) => void; onProject: (id: string) => void
}) {
  const [threads, setThreads] = useState(seed)
  const [selected, setSelected] = useState('arun')
  const [filter, setFilter] = useState<typeof filters[number]>('All Chats')
  const [search, setSearch] = useState('')
  const [drafts, setDrafts] = useState<Record<string, { text: string; file?: File }>>({})
  const [details, setDetails] = useState<'info' | 'phone' | null>(null)
  const [smile, setSmile] = useState(false)
  const [composeTo, setComposeTo] = useState('')
  const [composeProject, setComposeProject] = useState('')
  const compose = useRef<HTMLDialogElement>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const composer = useRef<HTMLInputElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const conversationHeading = useRef<HTMLHeadingElement>(null)
  const openedFiles = useRef(new Set<string>())
  const unread = threads.filter(thread => thread.unread && !thread.archived).length
  const projectFor = (thread: Thread) => projects.find(project => project.id === thread.projectId)
  const personFor = (thread: Thread) => engineers.find(person => person.id === thread.id)!
  const query = search.trim().toLowerCase()
  const visible = threads.filter(thread => {
    if (filter === 'Archived' ? !thread.archived : thread.archived || (filter === 'Unread' && !thread.unread)) return false
    return `${personFor(thread).name} ${projectFor(thread)?.title ?? thread.label ?? ''} ${personFor(thread).category.join(' ')}`.toLowerCase().includes(query)
  })
  const thread = visible.find(item => item.id === selected) ??
    (filter === 'Unread' && !query ? threads.find(item => item.id === selected && !item.archived) : undefined) ??
    (filter !== 'Unread' ? visible[0] : undefined)
  const person = thread && personFor(thread)
  const related = thread && projectFor(thread)
  const draft = (thread && drafts[thread.id]) || { text: '' }

  useEffect(() => {
    if (!recipient) return
    const id = recipient.person.id
    setThreads(items => items.some(item => item.id === id) ? items.map(item => item.id === id ? { ...item, projectId: recipient.projectId ?? item.projectId, archived: false, unread: false } : item) : [{ id, projectId: recipient.projectId, messages: [] }, ...items])
    setSelected(id)
    setFilter('All Chats')
    setSearch('')
    setDetails(null)
    setSmile(false)
  }, [recipient])
  useEffect(() => {
    if (active && log.current) log.current.scrollTop = log.current.scrollHeight
  }, [active, thread?.id, thread?.messages.length])
  useEffect(() => {
    const urls = openedFiles.current
    return () => urls.forEach(url => URL.revokeObjectURL(url))
  }, [])

  function selectThread(id: string) {
    setSelected(id)
    setDetails(null)
    setSmile(false)
    if (filter === 'Unread') setSearch('')
    setThreads(items => items.map(item => item.id === id && item.unread ? { ...item, unread: false } : item))
    if (filter === 'Unread' || !window.matchMedia('(min-width: 768px)').matches) requestAnimationFrame(() => conversationHeading.current?.focus())
  }
  function newThread(event: FormEvent) {
    event.preventDefault()
    if (!composeTo) return
    setThreads(items => items.some(item => item.id === composeTo)
      ? items.map(item => item.id === composeTo ? { ...item, projectId: composeProject || item.projectId, archived: false, unread: false } : item)
      : [{ id: composeTo, projectId: composeProject, messages: [] }, ...items])
    setSelected(composeTo)
    setFilter('All Chats')
    setSearch('')
    setDetails(null)
    setSmile(false)
    compose.current?.close()
    requestAnimationFrame(() => composer.current?.focus())
  }
  function saveDraft(patch: Partial<typeof draft>) {
    if (thread) setDrafts(old => ({ ...old, [thread.id]: { ...draft, ...patch } }))
  }
  function send(event: FormEvent) {
    event.preventDefault()
    if (!thread || thread.archived || (!draft.text.trim() && !draft.file)) return
    let attachment: Attachment | undefined
    if (draft.file) {
      const url = URL.createObjectURL(draft.file)
      openedFiles.current.add(url)
      attachment = { name: draft.file.name, url, size: `${Math.max(1, Math.round(draft.file.size / 1024))} KB` }
    }
    const message = { text: draft.text.trim(), date: Date.now(), outgoing: true, attachment }
    setThreads(items => items.map(item => item.id === thread.id ? { ...item, unread: false, messages: [...item.messages, message] } : item))
    saveDraft({ text: '', file: undefined })
    setSmile(false)
    composer.current?.focus()
  }

  return <section hidden={!active} aria-labelledby="messages-heading" className="mx-auto max-w-[1660px] px-4 pt-8 pb-8 sm:px-[5%]">
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div><p className={eyebrow}>Professional Messaging</p><h1 id="messages-heading" tabIndex={-1} className={headline}>Your Conversations.</h1><p className="mt-3 text-base text-[#3e4038] sm:text-lg">Stay connected with the professionals behind your projects.</p></div>
      <div className="flex flex-wrap items-center gap-3 xl:mb-5">
        <div className="flex flex-wrap rounded-full border border-[#ddd5c4] p-0.5" aria-label="Conversation filters">
          {filters.map(item => <button key={item} type="button" aria-pressed={item === filter} onClick={() => { setFilter(item); setSelected(item === 'All Chats' ? threads.find(entry => entry.id === selected && !entry.archived)?.id ?? '' : ''); setDetails(null); setSmile(false) }} className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-2.5 text-sm sm:px-3 ${item === filter ? 'bg-forest text-white' : 'text-[#49463e] hover:bg-[#ede9dd]'}`}>{item === 'Unread' && <span aria-hidden="true" className="size-2 rounded-full bg-rust" />}{item}{item === 'Unread' && ` (${unread})`}</button>)}
        </div>
        <button type="button" className={solid} onClick={() => { setComposeTo(''); setComposeProject(''); compose.current?.showModal() }}><Icon name="plus" />New Message</button>
      </div>
    </div>

    <div className="mt-7 grid min-w-0 gap-4 md:grid-cols-[minmax(212px,1fr)_minmax(0,2.92fr)] xl:mt-9 xl:gap-5">
      <section aria-labelledby="inbox-title" className={`${surface} min-w-0 overflow-hidden`}>
        <div className="p-4"><h2 id="inbox-title" tabIndex={-1} className="text-lg font-bold">Messages</h2>
          <label className="mt-3 flex items-center gap-2 rounded-lg border border-[#cfc7b7] px-2.5 text-[#625e54]"><Icon name="search" /><input aria-label="Search engineers or projects" placeholder="Search engineers or projects..." value={search} onChange={event => { setSearch(event.target.value); setDetails(null); setSmile(false) }} className="min-h-11 w-full min-w-0 text-sm text-[#202721] placeholder:text-[#625e54]" /></label>
        </div>
        <ul className="max-h-[310px] overflow-y-auto md:max-h-[530px]">
          {visible.map(item => {
            const engineer = personFor(item), latest = lastOf(item), day = latest && dayLabel(latest.date)
            return <li key={item.id} className="border-t border-[#e1daca]">
              <button type="button" aria-pressed={thread?.id === item.id} onClick={() => selectThread(item.id)} className={`flex min-h-[98px] w-full items-start gap-2.5 border-l-[3px] py-3 pr-3 pl-3 text-left outline-offset-[-3px]! ${thread?.id === item.id ? 'border-forest bg-[#ebeee4]' : 'border-transparent hover:bg-[#f0eee5]'}`}>
                <Portrait person={engineer} /><span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center justify-between gap-x-1"><span className="inline-flex items-center gap-1.5 text-sm font-bold">{engineer.name}{item.unread && <span className="size-2 shrink-0 rounded-full bg-rust"><span className="sr-only">Unread</span></span>}</span>{latest && <time className="text-xs text-[#59564d]" dateTime={new Date(latest.date).toISOString()}>{day === 'Today' ? timeLabel(latest.date) : day}</time>}</span>
                  <span className="mt-1 flex flex-wrap gap-1 text-xs"><span className="rounded-full bg-[#f4e1d4] px-2 py-0.5 text-[#75351c]">{engineer.id === 'neha' ? 'Consultant' : engineer.category[0]}</span>{(projectFor(item) || item.label) && <span className="max-w-full truncate rounded-full bg-[#e0e7da] px-2 py-0.5 text-ink">{projectFor(item)?.title ?? item.label}</span>}</span>
                  <span className="mt-2 line-clamp-2 text-sm leading-snug text-[#3e4038]">{latest?.text || latest?.attachment?.name || 'No messages yet.'}</span>
                </span>
              </button>
            </li>
          })}
          {!visible.length && <li className="border-t border-line p-4 text-sm text-[#514e43]">{query ? 'No conversations match your search.' : filter === 'Unread' ? 'No unread conversations.' : 'No archived conversations.'}</li>}
        </ul>
      </section>

      <section aria-label="Conversation" className={`${surface} flex min-h-[475px] min-w-0 flex-col md:min-h-[548px]`}>
        {thread && person ? <>
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e1daca] px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5"><Portrait person={person} /><div className="min-w-0"><h2 ref={conversationHeading} tabIndex={-1} className="text-lg leading-tight font-bold">{person.name}</h2><p className="mt-0.5 text-sm text-[#514e43]">{person.role} · Pune · {person.years} yrs exp</p></div></div>
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              {related && <button type="button" className={`${outline} max-w-full rounded-full bg-[#e8ece1] text-left`} onClick={() => onProject(related.id)}><Icon name="folder" size={15} /><span className="min-w-0 break-words">{related.title}{statusOf(related) === 'progress' ? ' (Active Project)' : ''}</span><Icon name="arrow" size={15} /></button>}
              <button type="button" className={outline} onClick={() => onProfile(person)}>View Profile <Icon name="arrow" size={15} /></button>
              <button type="button" aria-label="Call information" aria-expanded={details === 'phone'} aria-controls="call-information" className={`${outline} size-11 px-0`} onClick={() => setDetails(details === 'phone' ? null : 'phone')}><Icon name="phone" /></button>
              <button type="button" aria-label="Conversation information" aria-expanded={details === 'info'} aria-controls="conversation-information" className={`${outline} size-11 px-0`} onClick={() => setDetails(details === 'info' ? null : 'info')}><Icon name="info" /></button>
            </div>
          </header>
          <div id="call-information" hidden={details !== 'phone'} className="border-b border-line px-4 py-3 text-sm">Calling is unavailable for sample profiles. Use the conversation below to preview a message.</div>
          <div id="conversation-information" hidden={details !== 'info'} className="border-b border-line px-4 py-2 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2"><p>Sample conversation · Changes reset on refresh.</p><button type="button" className={outline} onClick={() => {
              setThreads(items => items.map(item => item.id === thread.id ? { ...item, archived: !item.archived, unread: false } : item))
              setSelected('')
              setDetails(null)
              setSmile(false)
              document.getElementById('inbox-title')?.focus()
            }}>{thread.archived ? 'Restore conversation' : 'Archive conversation'}</button></div>
          </div>
          <div ref={log} role="log" aria-label={`Messages with ${person.name}`} className="max-h-[490px] min-h-[320px] flex-1 overflow-y-auto px-4 py-4 sm:px-5">
            {thread.messages.map((message, index) => {
              const day = dayLabel(message.date)
              return <div key={index}>
                {(index === 0 || day !== dayLabel(thread.messages[index - 1].date)) && <p className="mb-4 flex items-center gap-3 text-center text-sm text-[#5b564c] before:h-px before:flex-1 before:bg-[#e0d7c6] after:h-px after:flex-1 after:bg-[#e0d7c6]">{day}</p>}
                <div className={`mb-4 flex flex-col gap-1.5 ${message.outgoing ? 'items-end' : 'items-start'}`}>
                  {message.text && <p className={`max-w-[min(100%,30rem)] rounded-xl border px-3 py-2 text-sm leading-relaxed break-words whitespace-pre-wrap ${message.outgoing ? 'rounded-br-sm border-forest bg-forest text-white' : 'border-[#ded6c5] bg-[#f0ede3]'}`}><span className="sr-only">{message.outgoing ? 'You: ' : `${person.name}: `}</span>{message.text}</p>}
                  {message.attachment && <a href={message.attachment.url} download={message.attachment.name} className={`${outline} max-w-full justify-start gap-3 py-2 text-left`}><span className="text-rust"><Icon name="file" size={25} /></span><span className="min-w-0 break-all">{message.attachment.name}<span className="block text-sm font-normal text-[#514e43]">{message.attachment.size}</span></span><Icon name="download" /></a>}
                  <time dateTime={new Date(message.date).toISOString()} className="text-xs text-[#5b564c]">{timeLabel(message.date)}</time>
                </div>
              </div>
            })}
            {!thread.messages.length && <p className="mt-8 text-center text-sm text-[#514e43]">Start a conversation with {person.name}.</p>}
          </div>
          {thread.archived ? <p className="mx-4 mb-4 rounded-lg border border-line p-3 text-sm">This conversation is archived. Restore it from conversation information to add a message.</p> :
            <form onSubmit={send} className={`${surface} mx-4 mb-4 grid min-w-0 gap-2 p-2.5 shadow-[0_5px_14px_#33291020]`}>
              {draft.file && <div className="flex min-w-0 items-center gap-2 px-1 text-sm"><Icon name="file" /><span className="min-w-0 flex-1 break-all">{draft.file.name}</span><button type="button" aria-label="Remove attachment" className={`${outline} size-11 px-0`} onClick={() => saveDraft({ file: undefined })}><Icon name="close" /></button></div>}
              {smile && <div className="flex flex-wrap gap-1" aria-label="Emoji options">{['🙂', '👍', '🙌'].map((emoji, i) => <button key={emoji} type="button" aria-label={['Smile', 'Thumbs up', 'Celebrate'][i]} className={`${outline} size-11 px-0`} onClick={() => { saveDraft({ text: draft.text + emoji }); setSmile(false); composer.current?.focus() }}>{emoji}</button>)}</div>}
              <div className="flex min-w-0 flex-wrap gap-2">
                <input ref={fileInput} type="file" hidden onChange={event => { const file = event.target.files?.[0]; if (file) saveDraft({ file }); event.target.value = '' }} />
                <button type="button" aria-label="Attach a file" className={`${outline} size-11 px-0`} onClick={() => fileInput.current?.click()}><Icon name="clip" /></button>
                <button type="button" aria-label="Insert emoji" aria-expanded={smile} className={`${outline} size-11 px-0`} onClick={() => setSmile(value => !value)}><Icon name="smile" /></button>
                <input ref={composer} aria-label={`Message ${person.name}`} className={`${field} order-first basis-full sm:order-none sm:basis-0 sm:flex-1`} placeholder={`Write a message to ${person.name}...`} value={draft.text} onChange={event => saveDraft({ text: event.target.value })} />
                <button type="submit" disabled={!draft.text.trim() && !draft.file} className={`${solid} ml-auto`}>Send <Icon name="arrow" size={15} /></button>
              </div>
              <p className="px-1 text-sm text-[#585449]">Preview only. Messages are not delivered.</p>
            </form>}
        </> : <p className="m-auto p-5 text-center text-sm text-[#514e43]">Select a conversation or start a new message.</p>}
      </section>
    </div>
    <dialog ref={compose} aria-labelledby="compose-title" className={`${surface} fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-auto bg-paper p-5 backdrop:bg-ink/50`} onClick={event => { if (event.target === event.currentTarget) { const r = event.currentTarget.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) compose.current?.close() } }}>
      <div className="mb-3 flex items-center justify-between"><h2 id="compose-title" className="font-display text-2xl font-bold text-ink">New Message</h2><button type="button" aria-label="Close new message" className={`${outline} size-11 px-0`} onClick={() => compose.current?.close()}><Icon name="close" /></button></div>
      <form onSubmit={newThread} className="grid gap-3">
        <label className="grid gap-1 text-sm font-semibold">Engineer<select required value={composeTo} onChange={event => setComposeTo(event.target.value)} className={field}><option value="">Choose an engineer</option>{engineers.map(engineer => <option key={engineer.id} value={engineer.id}>{engineer.name}</option>)}</select></label>
        <label className="grid gap-1 text-sm font-semibold">Related project<select value={composeProject} onChange={event => setComposeProject(event.target.value)} className={field}><option value="">No new project selected</option>{projects.map(project => <option key={project.id} value={project.id}>{project.title}</option>)}</select></label>
        <button className={`${solid} justify-self-end`} type="submit">Open conversation <Icon name="arrow" /></button>
      </form>
    </dialog>
  </section>
}

const topics = [
  { title: 'General Enquiries', copy: 'Questions about platform services, finding engineers, and project guidance.', action: 'Ask a Question', icon: 'bubbles' },
  { title: 'Technical Support', copy: 'Help with the AI design workspace, file uploads, or account issues.', action: 'Get Tech Help', icon: 'tools' },
  { title: 'Feedback & Suggestions', copy: 'Share your thoughts and ideas to help us improve the CIVIME experience.', action: 'Share Feedback', icon: 'bulb' },
] as const
const faqs = [
  { title: 'Finding the right engineer', answer: 'Open Find Engineers Near Me and filter by specialty or project type. Compare profiles, then select Contact Engineer to open a sample conversation.' },
  { title: 'Managing projects', answer: 'In My Projects, select a project to review its timeline, files and assigned engineer. Use Edit Project to update the details for this session.' },
  { title: 'Using the AI design workspace', answer: 'Enter your design preferences in the Design Studio for an illustrative floor-plan preview. Save a design to open it later in My Projects during this session.' },
  { title: 'Account-related questions', answer: 'Use the profile menu to edit your visible name and initials in the preview. This version does not have live accounts.' },
]

export function SupportPage({ active }: { active: boolean }) {
  const [category, setCategory] = useState<string>(topics[0].title)
  const [heroFailed, setHeroFailed] = useState(false)
  const [submitted, setSubmitted] = useState('')
  const [emailDraft, setEmailDraft] = useState('')
  const name = useRef<HTMLInputElement>(null)
  return <section hidden={!active} aria-labelledby="support-heading">
    <div className="relative isolate flex min-h-[232px] items-center overflow-hidden bg-[#f3efe4]">
      {!heroFailed ? <img src="/civime/dashboard/support-hero.webp" alt="" className="absolute inset-y-0 right-0 -z-20 hidden h-full w-[60%] object-cover object-[center_52%] md:block" onError={() => setHeroFailed(true)} /> :
        <svg aria-hidden="true" viewBox="0 0 380 170" className="absolute right-[8%] -z-20 hidden h-[86%] w-[35%] text-[#777e6e] md:block" fill="none" stroke="currentColor"><path d="m35 119 112-38 162 36-113 43zM75 109V54l97-36 91 28v70m-188-62 89 26 99-34m-99 34v70m13-77v47l72-25V51M92 68l55 17v48l-55-17zm18 6v47m20-40v47m65-59v44m23-52v42M147 81l-91-29m116-34v-14m91 42 43-17m-110 131v-21m-161-20-25 8m299-10 45 11" /></svg>}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#f7f3e9_30%,#f7f3e9_40%,transparent_66%)] max-md:bg-none" />
      <div className="w-full px-4 py-9 sm:px-[5%]"><p className={eyebrow}>Customer Support</p><h1 id="support-heading" tabIndex={-1} className={headline}>We&apos;re Here to Help.</h1><p className="mt-3 max-w-[430px] text-base leading-snug text-[#393b33] sm:text-lg">Have a question or need assistance? We’ll help you find your way around CIVIME.</p></div>
    </div>
    <div className="mx-auto max-w-[1660px] px-4 pt-6 pb-8 sm:px-[3.7%]">
      <div className="grid gap-4 md:grid-cols-3">
        {topics.map(topic => <article key={topic.title} className={`${surface} flex min-w-0 items-start gap-3 px-4 pt-4 pb-2 lg:gap-4`}>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f7ddce] text-rust"><Icon name={topic.icon} size={24} /></span>
          <div className="flex h-full min-w-0 flex-col"><h2 className="font-display text-lg leading-tight font-bold">{topic.title}</h2><p className="mt-2 text-sm leading-snug text-[#42443b]">{topic.copy}</p>
            <button type="button" className="mt-auto inline-flex min-h-11 items-center gap-2 self-start text-left text-sm font-bold text-forest hover:underline" onClick={() => { setCategory(topic.title); setSubmitted(''); name.current?.focus() }}>{topic.action} <Icon name="arrow" size={16} /></button>
          </div>
        </article>)}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,2.04fr)_minmax(0,1fr)]">
        <section className={`${surface} p-4 sm:p-5`} aria-labelledby="support-form-title">
          <h2 id="support-form-title" className="font-display text-[24px] leading-tight font-bold">Send Us a Message</h2>
          <p className="mt-1 text-sm text-[#47483f]">For a response from the support team, use the official email or phone number.</p>
          <form className="mt-4 grid gap-3" onChange={() => setSubmitted('')} onSubmit={event => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            const subject = `${data.get('subject') ?? ''}`.trim()
            const message = `${data.get('message') ?? ''}`.trim()
            if (!subject || !message || !name.current?.value.trim()) { setSubmitted('Please enter your name, a subject and a message.'); return }
            const body = `Name: ${name.current.value.trim()}\nReply email: ${data.get('email')}\nCategory: ${category}\n\n${message}`
            setEmailDraft(`mailto:civimeofficial@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
            setSubmitted('Your draft is ready. Nothing was sent.')
          }}>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid min-w-0 gap-1 text-sm font-semibold">Full Name<input ref={name} name="name" required autoComplete="name" placeholder="Enter your full name" className={field} /></label>
              <label className="grid min-w-0 gap-1 text-sm font-semibold">Email Address<input name="email" required type="email" autoComplete="email" placeholder="Enter your email address" className={field} /></label>
              <label className="grid min-w-0 gap-1 text-sm font-semibold">Subject<input name="subject" required placeholder="How can we help you?" className={field} /></label>
              <label className="grid min-w-0 gap-1 text-sm font-semibold">Enquiry Category<select name="category" value={category} onChange={event => setCategory(event.target.value)} className={field}>{topics.map(topic => <option key={topic.title}>{topic.title}</option>)}</select></label>
            </div>
            <label className="grid min-w-0 gap-1 text-sm font-semibold">Message<textarea name="message" required rows={3} placeholder="Describe your question or issue in detail..." className={`${field} resize-y`} /></label>
            <div className="flex flex-wrap items-center gap-3"><button type="submit" className={solid}>Submit Message <Icon name="arrow" size={16} /></button><p className="text-sm text-[#514e43]">This preview does not send messages.</p></div>
            {submitted && <div className="flex flex-wrap items-center gap-x-3 rounded-lg bg-[#e6ece0] px-3 py-2 text-sm text-ink"><p role="status">{submitted}</p>{emailDraft && submitted === 'Your draft is ready. Nothing was sent.' && <a className="inline-flex min-h-11 items-center font-bold underline" href={emailDraft}>Open in your email app</a>}</div>}
          </form>
        </section>
        <div className="grid min-w-0 gap-4">
          <section className={`${surface} p-4 sm:px-5`} aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="mb-1 font-display text-lg font-bold">How Can We Help?</h2>
            {faqs.map(item => <details key={item.title} className="group border-b border-[#e1daca] last:border-b-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-sm hover:text-forest [&::-webkit-details-marker]:hidden">{item.title}<span className="text-forest group-open:rotate-90"><Icon name="arrow" size={16} /></span></summary>
              <p className="pb-3 text-sm leading-relaxed text-[#484b40]">{item.answer}</p>
            </details>)}
          </section>
          <section className={`${surface} p-4 sm:px-5`} aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="font-display text-lg font-bold">Official Contact Information</h2>
            <div className="mt-1 grid justify-items-start text-sm"><a className="inline-flex min-h-11 flex-wrap items-center gap-x-1 break-all hover:underline" href="mailto:civimeofficial@gmail.com">Support Email: <span>civimeofficial@gmail.com</span></a><a className="inline-flex min-h-11 items-center hover:underline" href="tel:+919146059446">Support Phone: +91 91460 59446</a></div>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[#efe9dc] px-2 py-1 text-xs text-[#504837]"><Icon name="headset" size={14} /> CIVIME Customer Care</span>
          </section>
        </div>
      </div>
    </div>
  </section>
}

