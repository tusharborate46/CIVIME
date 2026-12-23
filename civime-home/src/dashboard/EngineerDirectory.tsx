import { useState } from 'react'

const specialties = ['All', 'Structural', 'Civil', 'Architectural', 'Construction', 'Interior']
export const engineers = [
  { id: 'arun', name: 'Arun Deshmukh', role: 'Principal Structural Engineer', company: 'Deshmukh & Associates', area: 'Shivajinagar', years: 14, rating: '4.9', reviews: 124, category: ['Structural','Civil'], projects: ['Residential','Commercial'], tags: ['Concrete Structures','Seismic Design','Residential Villas'], description: 'Specialising in reinforced concrete structures, seismic design, and residential villa engineering. Experienced in municipal approvals.', photos: ['villa','office'], cover: 'contemporary', badge: 'Top Rated', available: true, x: 53, y: 62 },
  { id: 'priya', name: 'Priya Kulkarni', role: 'Lead Architectural & Civil Consultant', company: '', area: 'Kalyani Nagar', years: 11, rating: '4.8', reviews: 98, category: ['Architectural','Civil'], projects: ['Residential','Commercial','Renovation'], tags: ['Sustainable Homes','Building Permissions','Steel Frames'], description: 'Expertise in modern sustainable homes, building permissions, structural analysis, and steel-frame designs.', photos: ['minimalist','office'], cover: 'office', badge: 'Verified Partner', available: true, x: 80, y: 29 },
  { id: 'rajesh', name: 'Rajesh Mehta', role: 'Senior Civil & Structural Engineer', company: '', area: 'Kothrud', years: 18, rating: '4.9', reviews: 142, category: ['Civil','Structural','Construction'], projects: ['Residential','Commercial'], tags: ['Structural Design','Residential','Seismic'], description: 'Residential and commercial structural design, foundation planning, and site coordination.', photos: ['office'], cover: 'office', badge: '', available: true, x: 18, y: 76 },
  { id: 'neha', name: 'Neha Sharma', role: 'Architectural Engineer & Project Consultant', company: '', area: 'Baner', years: 9, rating: '4.7', reviews: 76, category: ['Architectural','Interior'], projects: ['Residential','Renovation'], tags: ['Civil Works','Residential Villas','Permits'], description: 'Architectural coordination for residential villas, interior renovations, and building permits.', photos: ['minimalist'], cover: 'minimalist', badge: '', available: true, x: 16, y: 38 },
  { id: 'vikram', name: 'Vikram Joshi', role: 'Construction & Site Engineer', company: '', area: 'Viman Nagar', years: 7, rating: '4.6', reviews: 43, category: ['Construction','Civil'], projects: ['Commercial','Renovation'], tags: ['Site Planning','Renovation','Cost Planning'], description: 'Commercial construction coordination, site planning, and renovation cost estimates.', photos: ['contemporary'], cover: 'contemporary', badge: '', available: false, x: 91, y: 46 },
  { id: 'ananya', name: 'Ananya Patil', role: 'Interior Design & Build Consultant', company: '', area: 'Hadapsar', years: 4, rating: '4.8', reviews: 36, category: ['Interior','Architectural'], projects: ['Residential','Renovation'], tags: ['Interiors','Space Planning','Renovation'], description: 'Residential space planning and sustainable interior renovations.', photos: ['eco'], cover: 'eco', badge: '', available: true, x: 87, y: 81 },
]
export type Engineer = typeof engineers[number]
type Handler = (engineer: Engineer) => void

const surface = 'rounded-[9px] border border-[#ded4c1] bg-[#fbf8ef]/80 shadow-[0_1px_3px_#36200b14]'
const solid = 'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-forest px-3 text-center text-sm font-bold text-white'
const outline = 'inline-flex min-h-11 items-center justify-center rounded-md border border-[#d6ccb9] px-3 text-center text-sm font-bold text-forest hover:bg-[#ece8da]'
const path = { search: 'M21 21l-5-5M3 10a7 7 0 1 1 14 0 7 7 0 0 1-14 0Z', pin: 'M20 9c0 6-8 13-8 13S4 15 4 9a8 8 0 1 1 16 0Z M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z', arrow: 'M4 12h15m-6-6 6 6-6 6' }

function Glyph({ name, size = 18 }: { name: keyof typeof path; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={path[name]} /></svg>
}

function Picture({ name, className = '', fallback = 'Image unavailable' }: { name: string; className?: string; fallback?: string }) {
  const [failed, setFailed] = useState('')
  return !name || failed === name ? <span className={`grid place-items-center bg-[#e0e6d8] text-center text-sm font-bold text-forest ${className}`}>{fallback}</span> : <img alt="" src={`/civime/dashboard/${name}.webp`} className={`object-cover ${className}`} onError={() => setFailed(name)} />
}

function Portrait({ person, className }: { person: Engineer; className: string }) {
  return <Picture name={['vikram','ananya'].includes(person.id) ? '' : person.id} fallback={person.name.split(' ').map(s => s[0]).join('')} className={`${className} shrink-0 object-[center_26%]`} />
}

function Rating({ person }: { person: Engineer }) {
  return <span className="inline-flex flex-wrap items-center gap-1 text-sm whitespace-nowrap"><span aria-hidden="true" className="text-base leading-none text-[#a95811]">★</span><strong aria-label={`${person.rating} out of 5`}>{person.rating}</strong><span className="text-[#524e45]">({person.reviews} reviews)</span></span>
}

function Actions({ person, onProfile, onContact, arrow = false }: { person: Engineer; onProfile: Handler; onContact: Handler; arrow?: boolean }) {
  return <div className="flex flex-wrap gap-2"><button type="button" aria-label={`View profile for ${person.name}`} className={outline} onClick={() => onProfile(person)}>View Profile</button><button type="button" aria-label={`Contact ${person.name}`} className={solid} onClick={() => onContact(person)}>Contact Engineer {arrow && <Glyph name="arrow" size={15} />}</button></div>
}

export function EngineerProfile({ person, onContact }: { person: Engineer; onContact: Handler }) {
  return <>
    <Picture name={person.cover} className="h-36 w-full rounded-lg" />
    <div className="flex flex-wrap items-center gap-3"><Portrait person={person} className="size-[68px] rounded-full" /><div><p className="font-bold">{person.role}{person.company && ` · ${person.company}`}</p><p className="text-sm">{person.area}, Pune · {person.years} years of experience</p><Rating person={person} /></div></div>
    <p className="text-sm leading-relaxed">{person.description}</p>
    <div className="flex flex-wrap gap-1.5">{person.tags.map(tag => <span key={tag} className="rounded-full border border-line px-2 py-0.5 text-sm">{tag}</span>)}</div>
    <p className="text-sm">{person.available ? 'Available for new projects' : 'Not currently available'} · Sample profile</p>
    <button type="button" className={`${solid} justify-self-start`} onClick={() => onContact(person)}>Contact Engineer <Glyph name="arrow" /></button>
  </>
}

const roads = ['M-45 241C110 197 215 284 324 210S496 109 640 128', 'M-30 28C103 52 155 150 281 157S463 211 646 180','M37-23C93 57 147 83 152 130S119 223 190 299','M216-21C223 67 288 103 297 141S277 214 340 283','M495-14C441 49 466 107 423 146S365 220 402 291','M598-23C585 53 563 72 561 136S604 226 534 297']
function MapPanel({ people, onProfile }: { people: Engineer[]; onProfile: Handler }) {
  const [pin, setPin] = useState('arun')
  const [zoom, setZoom] = useState(1)
  const selected = people.find(p => p.id === pin) ?? people[0]
  const centerX = selected?.x ?? 50
  const centerY = selected?.y ?? 50
  return <section className={`${surface} min-w-0 overflow-hidden`} aria-labelledby="engineer-map-title">
    <h2 id="engineer-map-title" className="border-b border-line px-4 py-2.5 font-display text-lg font-bold">Engineer Locations – Pune Area</h2>
    <div className="relative h-[265px] overflow-hidden bg-[#f0eadc] md:h-[282px]">
      <svg aria-hidden="true" viewBox="0 0 620 280" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" style={{ transform: `scale(${zoom})`, transformOrigin: `${centerX}% ${centerY}%` }}>
        <rect width="620" height="280" fill="#f6f1e5" />
        <path d="M0 0h94l-6 37-30 18-58-17Zm129 73 67-12 47 42-32 39-62-9Zm-91 116 54-23 57 22-13 49-65 27-68-22Zm312-145 45-27 51 18 6 22-60 29-53-16Zm121 141 54 9 22 35-16 51h-82l-22-46Zm104-166 45-19v66l-25 12-29-27Z" fill="#dae3ce" />
        <g fill="none" stroke="#ded2bc" strokeWidth=".75">
          {Array.from({length: 36}, (_, i) => <path key={i} d={`M${i*18-32} -15q${25-(i%6)*10} 66 ${18+(i%5)*7} 102t${55-(i%7)*19} 190`} />)}
          {Array.from({length: 20}, (_, i) => <path key={i} d={`M-20 ${i*15-13}q130 ${22-(i%5)*12} 269 ${i%7*4}t382 ${42-(i%6)*13}`} />)}
        </g>
        <path d="M330-10c-20 39 26 59 71 68s69-17 103 2 38 61 73 62 30-12 53-6" fill="none" stroke="#aec7cc" strokeWidth="6" />
        {roads.map(road => <path key={road} d={road} fill="none" stroke="#b7977d" strokeWidth="5" />)}
        {roads.map(road => <path key={road} d={road} fill="none" stroke="#ead6ba" strokeWidth="3.2" />)}
        <g fill="#41463b" fontFamily="sans-serif" fontSize="13" textAnchor="middle"><text x="179" y="27">Baner</text><text x="157" y="229">Kothrud</text><text x="303" y="203">Shivajinagar</text><text x="508" y="91">Kalyani Nagar</text><text x="528" y="250">Hadapsar</text></g>
      </svg>
      <div className="absolute top-2 left-2 z-20 grid rounded-lg border border-[#d9cebb] bg-[#fbf8ef] shadow-sm">
        <button type="button" aria-label="Zoom in" disabled={zoom >= 1.7} className="size-11 border-b border-line text-lg disabled:text-[#68635a]" onClick={() => setZoom(z => Math.min(1.7, z + .35))}>+</button>
        <button type="button" aria-label="Zoom out" disabled={zoom <= 1} className="size-11 text-lg disabled:text-[#68635a]" onClick={() => setZoom(z => Math.max(1, z - .35))}>−</button>
      </div>
      {people.map(p => {
        const x = centerX+(p.x-centerX)*zoom
        const y = centerY+(p.y-centerY)*zoom
        if (x < 4 || x > 96 || y < 5 || y > 95) return null
        return <button type="button" key={p.id} aria-label={`Show ${p.name} in ${p.area}`} aria-pressed={selected?.id === p.id} onClick={() => setPin(p.id)} className={`absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ${selected?.id === p.id ? 'z-10 text-[#a64022]' : 'text-forest'}`} style={{ left: `${x}%`, top: `${y}%` }}><svg aria-hidden="true" width="25" height="29" viewBox="0 0 25 29" fill="currentColor" stroke="#faf8f0" strokeWidth="1.5"><path d="M12.5 28C10 25 2 18 2 11.8a10.5 10.5 0 1 1 21 0c0 6.2-8 13.2-10.5 16.2Z" /><circle cx="12.5" cy="11.5" r="3.8" fill="#faf8f0" stroke="none" /></svg></button>
      })}
      {selected ? <button type="button" onClick={() => onProfile(selected)} aria-label={`View map profile for ${selected.name}`} className="absolute right-2 bottom-2 z-10 flex max-w-[calc(100%-16px)] items-center gap-2 rounded-md border border-line bg-[#fbf8ef] p-1.5 text-left shadow-md"><Picture name={selected.cover} className="size-11 shrink-0 rounded" /><span className="text-sm leading-tight"><strong className="block">{selected.name} · {selected.years} yrs exp</strong><span className="block">{selected.area}, Pune</span></span></button> : <p className="absolute right-2 bottom-2 rounded-md bg-paper p-2 text-sm">No matching locations</p>}
    </div>
    <p className="px-4 py-2 text-sm text-[#514d43]">Illustrative map · sample locations</p>
  </section>
}

function Dropdown({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return <label className="flex min-h-11 items-center"><span className="sr-only">{label}</span><select value={value} onChange={e => onChange(e.target.value)} className={`min-h-11 max-w-full rounded-full border border-[#d8cfbc] px-2 text-sm ${value ? 'bg-[#e3eadf] font-semibold text-forest' : 'bg-transparent'}`}><option value="">{label}</option>{options.map(option => <option key={option}>{option}</option>)}</select></label>
}

export default function EngineerDirectory({ active, onProfile, onContact }: { active: boolean; onProfile: Handler; onContact: Handler }) {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('Pune, Maharashtra')
  const [search, setSearch] = useState({query: '', location: 'Pune, Maharashtra'})
  const [specialty, setSpecialty] = useState('All')
  const [experience, setExperience] = useState('')
  const [project, setProject] = useState('')
  const [availability, setAvailability] = useState('')
  const matches = engineers.filter(p => {
    const q = search.query.toLowerCase().trim()
    const l = search.location.toLowerCase().trim().split(',')[0]
    return `${p.name} ${p.role} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(q)
      && (!l || `pune maharashtra ${p.area.toLowerCase()}`.includes(l))
      && (specialty === 'All' || p.category.includes(specialty))
      && (!experience || (experience === 'Under 10 years' ? p.years < 10 : experience === '10–14 years' ? p.years >= 10 && p.years < 15 : p.years >= 15))
      && (!project || p.projects.includes(project)) && (!availability || p.available === (availability === 'Available now'))
  })
  const featured = matches.filter(p => p.badge)
  const nearby = matches.filter(p => !p.badge)
  return <div hidden={!active}>
    <div className="mx-auto max-w-[1720px] px-4 pt-8 pb-9 sm:px-[3.5%]">
      <div className="sm:px-5">
        <p className="flex items-center gap-2 text-sm font-bold text-rust before:h-px before:w-5 before:bg-current">EXPERT DIRECTORY</p>
        <h1 id="directory-heading" tabIndex={-1} className="mt-1 font-display text-[clamp(2rem,2.8vw,3.2rem)] leading-[1.12] font-bold tracking-[-.03em] text-forest">Find the Right Expert for Your Project.</h1>
        <p className="mt-2 text-base leading-snug">Discover civil engineering professionals who can bring your ideas to life.</p>
      </div>
      <form className="mt-4 grid gap-2.5 sm:grid-cols-[minmax(0,2.35fr)_minmax(0,1fr)_auto]" onSubmit={e => {e.preventDefault(); setSearch({query,location})}}>
        <label className={`${surface} flex min-h-11 items-center gap-2 px-3 text-[#4c514b] focus-within:outline-2 focus-within:outline-forest`}><Glyph name="search" /><input aria-label="Search by engineer name or expertise" type="search" placeholder="Search by engineer name or expertise… (e.g. structural, foundations)" value={query} onChange={e => setQuery(e.target.value)} className="min-w-0 flex-1 py-2 text-sm text-[#151c1b] outline-none focus-visible:outline-none" /></label>
        <label className={`${surface} flex min-h-11 items-center gap-2 px-3 text-[#4c514b] focus-within:outline-2 focus-within:outline-forest`}><Glyph name="pin" /><input aria-label="Location" type="search" placeholder="City or neighborhood" value={location} onChange={e => setLocation(e.target.value)} className="min-w-0 flex-1 py-2 text-sm text-[#151c1b] outline-none focus-visible:outline-none" /></label>
        <button type="submit" className={solid}><Glyph name="search" />Search</button>
      </form>
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div className="flex flex-wrap items-center gap-x-3">
          <div className="flex flex-wrap items-center gap-x-1.5" role="group" aria-label="Specialisation"><span className="mr-1 text-sm font-bold">Specialisation</span>{specialties.map(item => <button type="button" key={item} aria-pressed={item === specialty} onClick={() => setSpecialty(item)} className="grid min-h-11 items-center rounded-full"><span className={`rounded-full border px-2 py-0.5 text-sm ${item === specialty ? 'border-forest bg-forest text-white' : 'border-[#d8cfbc]'}`}>{item}</span></button>)}</div>
          <div className="flex flex-wrap items-center gap-1.5"><Dropdown label="Years of Experience" value={experience} options={['Under 10 years','10–14 years','15+ years']} onChange={setExperience} /><Dropdown label="Project Type" value={project} options={['Residential','Commercial','Renovation']} onChange={setProject} /><Dropdown label="Availability" value={availability} options={['Available now','Not available']} onChange={setAvailability} /></div>
        </div>
        <p role="status" className="text-sm text-[#514d43]">{matches.length} sample {matches.length === 1 ? 'engineer' : 'engineers'} found</p>
      </div>
      {featured.length > 0 && <section className="mt-3" aria-labelledby="featured-professionals">
        <h2 id="featured-professionals" className="mb-2 font-display text-lg font-bold">Featured Professionals</h2>
        <div className="grid gap-4 lg:grid-cols-2">{featured.map(p => <article key={p.id} className={`${surface} relative min-w-0 overflow-hidden`}>
          <Picture name={p.cover} className="h-[89px] w-full object-[center_49%]" />
          <span className="absolute top-3 left-3 rounded-full border border-[#c1d0be] bg-[#eaf2e5] px-2 py-0.5 text-xs font-bold text-forest">{p.badge} · {p.available ? 'Available' : 'Not available'}</span>
          <div className="px-3 pb-2">
            <div className="flex flex-wrap items-start gap-2.5">
              <Portrait person={p} className="relative -mt-6 size-[73px] rounded-full border-2 border-[#faf7ed]" />
              <div className="min-w-0 flex-1 basis-[170px] pt-1.5"><div className="flex flex-wrap items-center justify-between gap-x-2"><h3 className="font-display text-lg leading-tight font-bold">{p.name}</h3><Rating person={p} /></div><p className="mt-0.5 text-sm leading-tight">{p.role}{p.company ? ` · ${p.company}` : ''}</p><p className="mt-0.5 text-sm text-[#524e45]">{p.area}, Pune · {p.years} yrs exp</p></div>
            </div>
            <p className="mt-1.5 max-w-[55ch] text-sm leading-snug">{p.description}</p>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2"><div className="flex gap-1.5">{p.photos.map(photo => <Picture key={photo} name={photo} className="h-[35px] w-[58px] rounded-md" />)}</div><Actions person={p} onProfile={onProfile} onContact={onContact} arrow /></div>
          </div>
        </article>)}</div>
      </section>}
      <div className="mt-5 grid items-start gap-4 lg:grid-cols-2">
        <section className="min-w-0" aria-labelledby="nearby-engineers">
          <h2 id="nearby-engineers" className="mb-2 font-display text-lg font-bold">All Nearby Engineers</h2>
          {matches.length ? <div className={`${surface} divide-y divide-line`}>{[...nearby,...featured].map(p => <article key={p.id} className="grid min-w-0 grid-cols-[55px_minmax(0,1fr)] gap-x-2.5 gap-y-1.5 p-3 sm:grid-cols-[70px_minmax(0,1fr)] xl:grid-cols-[70px_minmax(0,1fr)_auto]">
            <Portrait person={p} className="size-[55px] rounded-md sm:size-[70px]" />
            <div className="min-w-0"><h3 className="font-bold leading-tight">{p.name}</h3><p className="text-sm leading-tight">{p.role}</p><p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-[#524e45]"><span>{p.area}, Pune · {p.years} yrs exp</span><Rating person={p} /></p><div className="mt-1 flex flex-wrap gap-1">{p.tags.map(tag => <span key={tag} className="rounded-full border border-line bg-paper px-1.5 text-xs">{tag}</span>)}</div></div>
            <div className="col-span-2 flex flex-col items-start gap-1 xl:col-span-1 xl:items-end"><Picture name={p.cover} className="hidden h-9 w-[68px] rounded-md xl:block" /><Actions person={p} onProfile={onProfile} onContact={onContact} /></div>
          </article>)}</div> : <div className={`${surface} p-4 text-sm`}><p>No engineers match your search. Try another name, location, or filter.</p><button type="button" className={`${outline} mt-3`} onClick={() => { setQuery(''); setLocation('Pune, Maharashtra'); setSearch({query:'',location:'Pune, Maharashtra'}); setSpecialty('All'); setExperience(''); setAvailability(''); setProject('') }}>Reset search and filters</button></div>}
        </section>
        <MapPanel people={matches} onProfile={onProfile} />
      </div>
    </div>
  </div>
}

