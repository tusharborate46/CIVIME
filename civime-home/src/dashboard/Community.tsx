import { useEffect, useRef, useState } from 'react'
import { engineers } from './EngineerDirectory'

const icons = {
  arrow: 'M4 12h15m-6-6 6 6-6 6', back: 'M20 12H5m6-6-6 6 6 6',
  search: 'M21 21l-5-5M3 10a7 7 0 1 1 14 0 7 7 0 0 1-14 0Z',
  heart: 'M12 21 3.7 13a5 5 0 0 1 7-7l1.3 1.3L13.3 6a5 5 0 0 1 7 7z',
  bookmark: 'M6 3h12v18l-6-4-6 4z', pin: 'M20 9c0 6-8 13-8 13S4 15 4 9a8 8 0 1 1 16 0ZM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  more: 'M12 5h.01M12 12h.01M12 19h.01', close: 'm6 6 12 12M18 6 6 18',
  image: 'M3 4h18v16H3zm0 12 6-6 4 4 3-3 5 5M15 8h.01',
}
function Icon({ name, size = 18, filled = false }: { name: keyof typeof icons; size?: number; filled?: boolean }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={name === 'more' ? 3 : 1.55} strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]} /></svg>
}

const project = (id: string, title: string, image: string, kind: string, city: string, engineer: string, likes: number, tags: string[], summary: string, ratio = 'aspect-[1.35]') => ({ id, title, image, kind, city, engineer, likes, tags, summary, ratio })
const catalog = [
  project('hillside', 'Hillside Stone Villa', 'villa', 'Residential', 'Pune', 'arun', 142, ['Residential', 'Architecture'], 'A stone and timber villa with terraced gardens and wide views.'),
  project('pavilion', 'Eco-Pavilion Residence', 'eco', 'Eco-Home', 'Lonavala', 'neha', 214, ['Residential', 'Sustainable Design'], 'A compact residence with a low-energy envelope and a garden-facing living area.', 'aspect-[1.15]'),
  project('court', 'Courtyard House', 'villa', 'Residential', 'Pune', 'arun', 203, ['Residential', 'Architecture'], 'Modern 4-BHK residence utilizing local stone and cantilevered steel.'),
  project('brick', 'Urban Brick Apartments', 'community-brick', 'Apartment', 'Pune', 'vikram', 112, ['Residential', 'Construction'], 'Contemporary brick apartments with shaded balconies and an active street frontage.', 'aspect-[1.90]'),
  project('floor', 'Ground Floor Layout – Villa', 'plan', 'Structural Drafting', 'Pune', 'rajesh', 89, ['Construction', 'Architecture'], 'An illustrative ground-floor plan showing shared living spaces and an internal courtyard.', 'aspect-[1.55]'),
  project('atrium', 'Atrium Office Complex', 'community-atrium', 'Commercial', 'Mumbai', 'priya', 176, ['Commercial', 'Architecture'], 'A bright central atrium with planted meeting spaces and flexible offices.', 'aspect-[1.9]'),
  project('studio', 'Riverside Studio Interior', 'community-interior', 'Interior Design', 'Pune', 'ananya', 95, ['Interior Design', 'Renovation'], 'A warm timber interior with a compact layout and generous natural light.', 'aspect-[1.9]'),
  project('geometric', 'Geometric Terraced House', 'minimalist', 'Villa', 'Alibaug', 'neha', 188, ['Residential', 'Architecture'], 'A minimalist concrete home arranged around a series of outdoor terraces.', 'aspect-[1.12]'),
  project('cantilever', 'Modern Cantilever Villa', 'villa', 'Residential', 'Pune', 'arun', 138, ['Residential', 'Architecture'], 'A contemporary glazed villa defined by long horizontal rooflines.'),
  project('glass', 'Glass Atrium Complex', 'office', 'Commercial', 'Mumbai', 'priya', 132, ['Commercial', 'Architecture'], 'A glazed commercial complex with a flexible office layout.'),
  project('concrete', 'Hillside Concrete House', 'minimalist', 'Residential', 'Lonavala', 'rajesh', 126, ['Residential', 'Architecture'], 'A quiet palette of concrete and glass set into the hillside.'),
  project('timber', 'Sustainable Timber Pavilion', 'community-timber', 'Eco-Design', 'Pune', 'neha', 118, ['Sustainable Design', 'Construction'], 'A naturally ventilated timber pavilion tucked among mature trees.'),
  project('bungalow', 'Courtyard Stone Bungalow', 'villa', 'Residential', 'Pune', 'arun', 107, ['Residential', 'Architecture'], 'A low-rise stone home focused on indoor-outdoor living.'),
  project('rise', 'Urban High-Rise Apartment', 'community-brick', 'Apartment', 'Bangalore', 'vikram', 101, ['Residential', 'Construction'], 'An urban housing concept with shared landscape and active street edges.'),
  project('lake', 'Lakeview Eco-Retreat', 'community-timber', 'Eco-Home', 'Mulshi', 'neha', 93, ['Residential', 'Sustainable Design'], 'A small timber retreat with sheltered outdoor seating.'),
  project('villa', 'Geometric Minimalist Villa', 'minimalist', 'Villa', 'Alibaug', 'rajesh', 86, ['Residential', 'Architecture'], 'Intersecting volumes that frame the garden and sky.'),
  project('campus', 'Botanical Corporate Campus', 'community-atrium', 'Commercial', 'Mumbai', 'priya', 83, ['Commercial', 'Sustainable Design'], 'A plant-filled corporate campus with welcoming shared spaces.'),
  project('tech', 'Innovation Tech Hub', 'office', 'Office Complex', 'Pune', 'arun', 81, ['Commercial', 'Architecture'], 'An office campus planned for collaboration and changing teams.'),
  project('retail', 'Contemporary Retail Center', 'community-atrium', 'Retail', 'Thane', 'vikram', 78, ['Commercial', 'Interior Design'], 'A daylit retail concourse with flexible storefronts.'),
  project('workshop', 'Industrial Modern Workshop', 'office', 'Industrial', 'Pune', 'rajesh', 72, ['Commercial', 'Renovation', 'Construction'], 'An adaptive reuse concept for a modern fabrication workshop.'),
]
type Entry = typeof catalog[number]
const people = Object.fromEntries(engineers.map(person => [person.id, person]))
const homeChips = ['All Projects', 'Residential', 'Commercial', 'Renovation', 'Interior Design', 'Sustainable Architecture', 'Structural & Drafting']
const feedChips = ['All', 'Residential', 'Commercial', 'Interior Design', 'Architecture', 'Renovation', 'Sustainable Design', 'Construction', 'Saved']
const collections = [
  { title: 'Trending Projects', caption: 'Popular designs from the sample collection', ids: ['cantilever', 'glass', 'timber'] },
  { title: 'Residential Projects', caption: 'Villas, bungalows, apartments and modern family homes', ids: ['bungalow', 'rise', 'lake'] },
  { title: 'Commercial Projects', caption: 'Offices, retail spaces, corporate campuses and modern workspaces', ids: ['campus', 'tech', 'retail'] },
]
const surface = 'rounded-lg border border-[#ddd4c1] bg-[#fcfaf3]/80 shadow-[0_1px_2px_#34250718]'
const mainButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-forest px-4 text-sm font-semibold text-white hover:bg-ink'
const iconButton = 'inline-grid size-11 shrink-0 place-items-center rounded-full hover:bg-forest/10 disabled:text-[#827d73] disabled:hover:bg-transparent'
const eyebrow = 'flex items-center gap-3 text-sm font-bold tracking-wide text-rust uppercase before:h-px before:w-6 before:bg-current'
const muted = 'text-[#514e44]'

function Picture({ image, className }: { image: string; className: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span role="img" aria-label="Image unavailable" className={`grid place-items-center bg-[#e4e7d9] text-forest ${className}`}><Icon name="image" size={22} /></span> :
    <img src={`/civime/dashboard/${image}.webp`} alt="" className={`object-cover ${className}`} onError={() => setFailed(true)} />
}

function Search({ value, onChange, explore = false }: { value: string; onChange: (value: string) => void; explore?: boolean }) {
  return <label className={`${surface} flex min-h-11 w-full min-w-0 items-center gap-2 px-3 text-[#615e54] focus-within:outline-2 focus-within:outline-forest`}>
    <Icon name="search" /><input type="search" aria-label="Search community projects" placeholder={explore ? 'Search projects, architecture, designs or engineers...' : 'Search projects, designs or inspiration...'} value={value} onChange={e => onChange(e.target.value)} className="min-h-11 w-full min-w-0 text-sm text-ink placeholder:text-[#615e54] focus-visible:outline-none" />
  </label>
}

function Chips({ options, value, onChange }: { options: string[]; value: string; onChange: (option: string) => void }) {
  return <div role="group" aria-label="Filter projects by category" className="flex min-w-0 flex-wrap gap-x-2">
    {options.map(option => <button key={option} type="button" aria-pressed={option === value} onClick={() => onChange(option)} className="grid min-h-11 items-center rounded-full text-sm">
      <span className={`rounded-full border px-3 py-1 ${option === value ? 'border-forest bg-forest text-white' : 'border-[#d9d0be] hover:bg-[#eee9dc]'}`}>{option}</span>
    </button>)}
  </div>
}

function Rail({ title, caption, children }: { title: string; caption: string; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const [ends, setEnds] = useState({ start: true, end: true })
  useEffect(() => {
    const el = track.current
    if (!el) return
    const update = () => setEnds({ start: el.scrollLeft < 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 })
    const observer = new ResizeObserver(update)
    observer.observe(el)
    if (el.firstElementChild) observer.observe(el.firstElementChild)
    el.addEventListener('scroll', update, { passive: true })
    update()
    return () => { observer.disconnect(); el.removeEventListener('scroll', update) }
  }, [children])
  return <section className="min-w-0">
    <div className="mb-2 flex min-w-0 items-center justify-between gap-2">
      <div><h2 className="font-display text-xl leading-tight font-semibold">{title}</h2><p className={`mt-0.5 text-sm ${muted}`}>{caption}</p></div>
      {!(ends.start && ends.end) && <div className="flex shrink-0"><button type="button" className={iconButton} aria-label={`Previous ${title.toLowerCase()}`} disabled={ends.start} onClick={() => track.current?.scrollBy({ left: -(track.current.clientWidth * .8) })}><span className="grid size-8 place-items-center rounded-full border border-line"><Icon name="back" size={17} /></span></button><button type="button" className={iconButton} aria-label={`Next ${title.toLowerCase()}`} disabled={ends.end} onClick={() => track.current?.scrollBy({ left: track.current.clientWidth * .8 })}><span className="grid size-8 place-items-center rounded-full border border-line"><Icon name="arrow" size={17} /></span></button></div>}
    </div>
    <div ref={track} className="overflow-x-auto px-0.5 py-0.5 [scrollbar-width:thin]">
      <div className="grid auto-cols-[minmax(245px,85%)] grid-flow-col gap-4 sm:auto-cols-[minmax(245px,calc((100%-1rem)/2))] lg:auto-cols-[minmax(245px,calc((100%-2rem)/3))]">{children}</div>
    </div>
  </section>
}

export default function Community({ page, onExplore, onBack, onProfile }: { page: 'community' | 'explore' | null; onExplore: () => void; onBack: () => void; onProfile: (id: string) => void }) {
  const [homeSearch, setHomeSearch] = useState('')
  const [feedSearch, setFeedSearch] = useState('')
  const [homeFilter, setHomeFilter] = useState('All Projects')
  const [feedFilter, setFeedFilter] = useState('All')
  const [sort, setSort] = useState('Popular')
  const [likes, setLikes] = useState<string[]>([])
  const [saved, setSaved] = useState<string[]>([])
  const [detail, setDetail] = useState<Entry | null>(null)
  const [columnCount, setColumnCount] = useState(4)
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const detailTrigger = useRef<HTMLElement | null>(null)
  const toggle = (list: string[], id: string) => list.includes(id) ? list.filter(item => item !== id) : [...list, id]
  const score = (entry: Entry) => entry.likes + Number(likes.includes(entry.id))
  const matches = (entry: Entry, query: string, filter: string) => {
    const category = filter === 'Sustainable Architecture' ? 'Sustainable Design' : filter === 'Structural & Drafting' ? 'Structural Drafting' : filter
    const inCategory = filter === 'All' || filter === 'All Projects' || (filter === 'Saved' ? saved.includes(entry.id) : entry.tags.includes(category) || entry.kind === category)
    return inCategory && `${entry.title} ${entry.city} ${entry.kind} ${entry.tags.join(' ')} ${people[entry.engineer].name} ${entry.summary}`.toLowerCase().includes(query.trim().toLowerCase())
  }
  const homeResults = catalog.filter(entry => matches(entry, homeSearch, homeFilter))
  const feed = catalog.filter(entry => matches(entry, feedSearch, feedFilter))
  if (sort === 'Most liked') feed.sort((a, b) => score(b) - score(a))
  if (sort === 'Name A–Z') feed.sort((a, b) => a.title.localeCompare(b.title))

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1280px)'), medium = window.matchMedia('(min-width: 1024px)'), small = window.matchMedia('(min-width: 640px)')
    const update = () => setColumnCount(wide.matches ? 4 : medium.matches ? 3 : small.matches ? 2 : 1)
    update()
    const media = [wide, medium, small]
    media.forEach(query => query.addEventListener('change', update))
    return () => media.forEach(query => query.removeEventListener('change', update))
  }, [])
  useEffect(() => {
    if (detail && page && dialog.current && !dialog.current.open) {
      dialog.current.showModal()
      closeButton.current?.focus()
    }
    if ((!detail || !page) && dialog.current?.open) dialog.current.close()
  }, [detail, page])

  function show(entry: Entry) {
    detailTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setDetail(entry)
  }
  function closeDetail() {
    dialog.current?.close()
    setDetail(null)
    detailTrigger.current?.focus()
  }
  function reactions(entry: Entry, overlay = false) {
    return <div className={`flex shrink-0 items-center ${overlay ? 'text-white' : 'text-forest'}`}>
      <button type="button" aria-label={`Like ${entry.title}`} aria-pressed={likes.includes(entry.id)} onClick={() => setLikes(list => toggle(list, entry.id))} className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-md px-1.5 text-sm ${overlay ? 'hover:bg-white/15' : 'hover:bg-[#e7ebdf]'}`}><Icon name="heart" size={17} filled={likes.includes(entry.id)} />{score(entry)}</button>
      <button type="button" aria-label={`Bookmark ${entry.title}`} aria-pressed={saved.includes(entry.id)} onClick={() => setSaved(list => toggle(list, entry.id))} className={`${iconButton} ${overlay ? 'hover:bg-white/15' : ''}`}><Icon name="bookmark" size={17} filled={saved.includes(entry.id)} /></button>
    </div>
  }
  function mini(entry: Entry) {
    const person = people[entry.engineer]
    return <article className={`${surface} relative grid min-w-0 grid-cols-[36%_minmax(0,1fr)] gap-2.5 p-1.5`} key={entry.id}>
      <div className="relative min-w-0 overflow-hidden rounded-md">
        <Picture image={entry.image} className="absolute inset-0 h-full w-full" />
        <span className="absolute top-1 left-1 max-w-[calc(100%-8px)] truncate rounded-full bg-[#fbf8ed] px-1.5 py-0.5 text-xs text-[#242b21]">{entry.kind} · {entry.city}</span>
      </div>
      <div className="min-w-0 py-0.5">
        <button type="button" onClick={() => show(entry)} className="block min-h-11 w-full rounded-md pr-7 text-left text-sm leading-snug font-bold hover:underline">{entry.title}<span className={`mt-0.5 block truncate font-normal ${muted}`}>{entry.kind} · {entry.city}</span></button>
        <div className="mt-1 text-sm leading-tight"><p className="font-semibold">{person.name}</p><p className={`line-clamp-1 ${muted}`}>{person.role}</p></div>
      </div>
      <button type="button" className={`${iconButton} absolute top-0 right-0`} aria-label={`Open details for ${entry.title}`} onClick={() => show(entry)}><Icon name="more" size={16} /></button>
    </article>
  }
  function feedCard(entry: Entry) {
    const person = people[entry.engineer]
    const featured = entry.id === 'court'
    return <article key={entry.id} className={`${surface} relative min-w-0 overflow-hidden ${featured ? 'border-forest bg-forest text-white' : ''}`}>
      {featured ? <>
        <Picture image={entry.image} className="aspect-[.91] w-full object-[65%_center]" />
        <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,#173529_35%)] px-3 pt-10 pb-2">
          <h2 className="text-lg leading-tight font-bold">{entry.title}</h2>
          <p className="mt-1 text-sm text-[#e4eee1]">By {person.name} · {entry.city}</p>
          <p className="mt-1.5 text-sm leading-snug">{entry.summary}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-2">
            <button type="button" onClick={() => show(entry)} className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-bold underline underline-offset-4">View Project <Icon name="arrow" size={15} /></button>
            <button type="button" onClick={() => onProfile(person.id)} className="min-h-11 rounded-md text-left text-sm underline underline-offset-4">View Engineer Profile</button>
            {reactions(entry, true)}
          </div>
        </div>
      </> : <>
        <button type="button" onClick={() => show(entry)} className="block w-full text-left focus-visible:outline-offset-[-3px]">
          <Picture image={entry.image} className={`${entry.ratio} w-full`} />
          <span className="flex min-h-11 items-center justify-between gap-2 px-3 py-1.5"><strong className="text-[15px] leading-tight">{entry.title}</strong><span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[#eee9dc] px-1.5 py-1 text-xs text-[#4c473e]"><Icon name="pin" size={12} />{entry.city}</span></span>
        </button>
        <div className="flex flex-wrap items-center justify-between gap-x-1 px-2.5 pb-1">
          <button type="button" aria-label={`View profile for ${person.name}`} onClick={() => onProfile(person.id)} className="flex min-h-11 min-w-0 items-center gap-2 rounded-md text-left text-sm leading-tight hover:underline">
            <Picture image={person.id} className="size-7 shrink-0 rounded-full" /><span className="min-w-0"><strong className="block">{person.name}</strong><span className={`line-clamp-1 ${muted}`}>{person.role}</span></span>
          </button>
          {reactions(entry)}
        </div>
      </>}
    </article>
  }

  return <>
    <div hidden={page !== 'community'}>
      <section className="relative isolate overflow-hidden border-b border-[#e9e0d0] bg-[#f5f1e6]">
        <Picture image="villa" className="absolute inset-y-0 right-0 -z-20 hidden h-full w-[41%] object-[60%_56%] md:block" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#f5f1e6_60%,transparent_83%)]" />
        <div className="mx-auto max-w-[1660px] px-4 pt-7 pb-4 sm:px-[5%]">
          <p className={eyebrow}>Discover &amp; Connect</p>
          <h1 id="community-heading" tabIndex={-1} className="mt-1 font-display text-[clamp(2.65rem,4.25vw,4rem)] leading-[1.08] font-bold tracking-[-.035em] text-ink">Community</h1>
          <p className="mt-2 max-w-[575px] text-[15px] leading-snug">Explore inspiring architectural designs, innovative construction projects and creative work from civil engineering professionals. Discover ideas and connect with the people behind the projects.</p>
        </div>
      </section>
      <div className="mx-auto grid max-w-[1660px] gap-5 px-4 pt-2 pb-5 sm:px-[3.5%]">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5"><Chips options={homeChips} value={homeFilter} onChange={setHomeFilter} /><div className="w-full sm:w-[267px]"><Search value={homeSearch} onChange={setHomeSearch} /></div></div>
        {homeFilter === 'All Projects' && !homeSearch.trim() ? collections.map(group => <Rail key={group.title} title={group.title} caption={group.caption}>{group.ids.map(id => mini(catalog.find(entry => entry.id === id)!))}</Rail>) :
          <section><h2 className="mb-2 font-display text-xl font-semibold">Matching Projects</h2><div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{homeResults.map(mini)}</div>{!homeResults.length && <p className={`${surface} p-4 text-sm`}>No projects match. Try another search or category.</p>}</section>}
        <section className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#e0d4bf] bg-[#f1ecdf] px-4 py-2.5">
          <div><h2 className="font-display text-xl leading-tight font-semibold">There’s More to Explore</h2><p className={`mt-1 text-sm ${muted}`}>Discover more projects, explore new ideas and find inspiration from engineers across CIVIME.</p></div>
          <button type="button" className={mainButton} onClick={onExplore}>Explore More <Icon name="arrow" /></button>
        </section>
      </div>
    </div>
    <div hidden={page !== 'explore'} className="mx-auto max-w-[1660px] px-4 pt-3 pb-8 sm:px-[5%]">
      <button type="button" onClick={onBack} className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-bold text-forest hover:underline"><Icon name="back" />Back to Community</button>
      <section className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div><p className={eyebrow}>Discovery Feed</p><h1 id="explore-heading" tabIndex={-1} className="mt-1 font-display text-[clamp(2.25rem,3.45vw,3.55rem)] leading-tight font-bold tracking-[-.03em] text-ink">Explore Projects</h1><p className="mt-2 max-w-[390px] text-[15px] leading-snug">Find inspiration in every design. Explore projects and discover the professionals behind them.</p></div>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <div className="w-full sm:w-[315px]"><Search value={feedSearch} onChange={setFeedSearch} explore /></div>
          <label className={`${surface} flex min-h-11 items-center gap-1 px-2.5 text-sm ${muted}`}>Sort by:
            <select value={sort} onChange={e => setSort(e.target.value)} className="min-h-11 rounded text-sm font-bold text-ink"><option>Popular</option><option>Most liked</option><option>Name A–Z</option></select>
          </label>
        </div>
      </section>
      <div className="mt-4 mb-2 flex flex-wrap items-center justify-between gap-x-3"><Chips options={feedChips} value={feedFilter} onChange={setFeedFilter} /><p role="status" className={`text-sm ${muted}`}>{feed.length} {feed.length === 1 ? 'project' : 'projects'} found</p></div>
      {feed.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: columnCount }, (_, col) => <div key={col} className="flex min-w-0 flex-col gap-4">{feed.filter((_, index) => index % columnCount === col).map(feedCard)}</div>)}
      </div> : <div className={`${surface} p-5 text-sm`}><p>{feedFilter === 'Saved' && !feedSearch ? 'No bookmarks yet. Bookmark a project to see it here.' : 'No projects match your filters.'}</p><button type="button" className="min-h-11 font-bold text-forest underline" onClick={() => { setFeedFilter('All'); setFeedSearch('') }}>Show all projects</button></div>}
      <p className={`mt-4 text-sm ${muted}`}>Sample projects · Likes and bookmarks are kept for this preview session.</p>
    </div>
    <dialog ref={dialog} aria-labelledby="community-detail-title" onCancel={event => { event.preventDefault(); closeDetail() }} className={`${surface} fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[550px] overflow-auto bg-paper p-0 backdrop:bg-ink/50`}>
      {detail && <><header className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-line bg-paper px-4 py-1.5"><h2 id="community-detail-title" className="font-display text-xl font-bold text-ink">{detail.title}</h2><button ref={closeButton} type="button" aria-label="Close project details" className={iconButton} onClick={closeDetail}><Icon name="close" /></button></header>
        <div className="grid gap-3 p-4"><Picture key={detail.id} image={detail.image} className="aspect-[1.75] w-full rounded-lg" /><p className={`text-sm ${muted}`}>{detail.kind} · {detail.city} · Sample project</p><p>{detail.summary}</p><p className="text-sm"><strong>{people[detail.engineer].name}</strong> · {people[detail.engineer].role}</p><div className="flex flex-wrap items-center justify-between gap-2"><button type="button" className={mainButton} onClick={() => { closeDetail(); onProfile(detail.engineer) }}>View Engineer Profile <Icon name="arrow" /></button>{reactions(detail)}</div></div></>}
    </dialog>
  </>
}

