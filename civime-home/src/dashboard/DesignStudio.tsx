import { useRef, useState } from 'react'
import type { FormEvent } from 'react'

const asset = (name: string) => `/civime/dashboard/${name}.webp`
const types = ['Residential', 'Commercial', 'Renovation', 'Industrial / Other'] as const
const floors = ['1 Floor', '2 Floors', '3 Floors', '4+ Floors']
const ideas = [
  { name: 'Modern Villas', style: 'Modern Contemporary', type: 'Residential', image: 'villa', caption: 'Modern Villas' },
  { name: 'Contemporary Homes', style: 'Contemporary Brick', type: 'Residential', image: 'contemporary', caption: 'Contemporary Homes' },
  { name: 'Commercial Buildings', style: 'Modern Commercial', type: 'Commercial', image: 'office', caption: 'Mixed-use building design' },
  { name: 'Minimalist Architecture', style: 'Minimalist', type: 'Residential', image: 'minimalist', caption: 'Minimalist' },
] as const
type Config = { vision: string; type: typeof types[number]; length: string; width: string; floors: string; style: typeof ideas[number]['style']; requirements: string }
const initial: Config = { vision: '', type: 'Residential', length: '60', width: '40', floors: '2 Floors', style: 'Modern Contemporary', requirements: 'Sustainable materials, natural light, terrace,\ndouble-height ceiling' }
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const areaOf = (config: Config) => Number(config.length) * Number(config.width)
const dimensionsValid = (config: Config) => [config.length, config.width].every(value => Number(value) >= .1 && Number(value) <= 10000)
const field = 'min-h-11 w-full min-w-0 rounded-md border border-[#d6ccb9] bg-transparent px-2.5 py-1.5 text-sm font-normal'
const panel = 'min-w-0 rounded-[10px] border border-[#ded4c1] bg-[#fbf8ef]/85 p-4 shadow-[0_2px_2px_#36200b12]'
const outline = 'min-h-11 rounded-md border border-forest px-2 text-center text-sm leading-tight font-bold text-forest hover:bg-[#e9eee2]'
const primary = 'flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-forest px-3 text-sm font-bold text-white hover:bg-ink'
const modes = [
  ['Chat with AI', 'M3 4h18v13H8l-5 4zm4 5h10m-10 4h7'],
  ['Form', 'M8 5H5v16h14V5h-3M8 3h8v4H8zm1 8h6m-6 4h6'],
] as const
type Mode = typeof modes[number][0]

function Arrow() {
  return <svg aria-hidden="true" className="inline shrink-0" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
}

function Art({ name, className = '' }: { name: string; className?: string }) {
  const [failed, setFailed] = useState('')
  return failed === name ? <span role="img" aria-label="Architecture image unavailable" className={`grid place-items-center bg-[#e5e3d5] p-2 text-center text-sm text-forest ${className}`}>Image unavailable</span> : <img src={asset(name)} alt="" className={`object-cover ${className}`} onError={() => setFailed(name)} />
}

function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: string; onChange: (option: T) => void }) {
  return <fieldset className="min-w-0">
    <legend className="mb-0.5 text-sm font-bold">{label}</legend>
    <div className="grid grid-cols-2 gap-x-1.5 sm:grid-cols-4">
      {options.map(option => <label key={option} className="relative grid min-h-11 min-w-0 cursor-pointer items-center">
        <input type="radio" name={label} checked={value === option} onChange={() => onChange(option)} className="peer sr-only" />
        <span className="grid min-h-8 place-content-center rounded-md border border-[#d6ccb9] px-1 text-center text-sm leading-tight peer-checked:border-forest peer-checked:bg-forest peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest">{option}</span>
      </label>)}
    </div>
  </fieldset>
}

function FloorPlan({ config }: { config: Config }) {
  const office = config.type === 'Commercial' || config.type === 'Industrial / Other'
  const compact = Number(config.width) < Number(config.length) * .6
  const oneFloor = config.floors === floors[0]
  const division = compact ? 131 : 165
  return <svg role="img" aria-label={`Illustrative ${config.type.toLowerCase()} floor plan for a ${config.length} by ${config.width} foot plot`} viewBox="0 0 290 205" className="h-full w-full text-[#46514d]">
    <defs><pattern id="studio-grid" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M11 0H0V11" fill="none" stroke="#e0dacb" strokeWidth=".55" /></pattern></defs>
    <rect width="290" height="205" fill="#faf7ed" /><rect x="16" y="10" width="258" height="185" fill="url(#studio-grid)" />
    <g stroke="currentColor" strokeWidth=".65" fill="none">
      <path d="M49 20h198m-198 8h198M49 16v19m198-19v19M31 40v133m-6-133h20m-20 133h20M49 185h198m-198-8v13m198-13v13M45 23l8-6m190 6 8-6m-224 25 8-5m-8 138 8-5" />
      <path d="M49 40h198v133H49z" strokeWidth="3.6" />
      <path d={`M49 87h${division-49}m0-47v33m0 19v25m0 16v40m0-95h82m-52 0v39m-30 0h21m15 0h46M49 145h${division-49}`} strokeWidth="2.4" />
      <path d={`M${division} 73l12 12m-12-12a17 17 0 0 1 12 5M${division} 117l-12 11m12-11a16 16 0 0 0-12 5m42 33 11 11m-11-11a15 15 0 0 1 11 5`} />
      <path d="M64 40h52m-67 56v32m17 45h57m82 0h28m14-63v27m-45-97h32" stroke="#faf7ed" strokeWidth="2" />
      <rect x="69" y="57" width="24" height="13" rx="2" /><path d="M72 53h6m6 0h6m-18 21h6m6 0h6m-25-14v5m32-5v5M111 44v8h34v-8M112 70h21v7h-21zM59 101h25v9h-16v17h-9zm33 11h17v9H92zM215 137h23v26h-23zm2 2h8v6h-8zm10 0h8v6h-8zM228 48h11v17h-11z" />
      {!oneFloor && <path d="M171 123h17v26h-17zm0 5h17m-17 5h17m-17 5h17m-17 5h17" />}
    </g>
    <g fill="currentColor" fontSize="8" fontFamily="sans-serif" textAnchor="middle">
      <text x="148" y="16">{config.length} ft</text><text transform="translate(25 106) rotate(-90)">{config.width} ft</text>
      <text x="113" y="65">{office ? 'Meeting' : 'Kitchen'}</text><text x="103" y="137">{office ? 'Workspace' : 'Living Area'}</text>
      <text x="99" y="161">{office ? 'Reception' : 'Terrace'}</text><text x="207" y="59">{office ? 'Office' : 'Guest Room'}</text><text x="220" y="102">Bath</text>
      <text x="219" y="131">{office ? 'Office' : 'Main Suite'}</text><text x="148" y="199">Concept schematic · not to scale</text>
    </g>
  </svg>
}

export default function DesignStudio({ active, onSave, onConnect }: { active: boolean; onSave: (design: { title: string; image: string; brief: string; type: Config['type'] }) => void; onConnect: () => void }) {
  const [config, setConfig] = useState(initial)
  const [generated, setGenerated] = useState<Config | null>(null)
  const [saved, setSaved] = useState<Config | null>(null)
  const [mode, setMode] = useState<Mode>('Form')
  const [chatInput, setChatInput] = useState('')
  const [chat, setChat] = useState<{ prompt: string; reply: string }[]>([])
  const inspiration = useRef<HTMLElement>(null)
  const preview = useRef<HTMLHeadingElement>(null)
  const chatLog = useRef<HTMLDivElement>(null)
  const shown = generated ?? initial
  const matched = shown.type === 'Commercial' || shown.type === 'Industrial / Other' ? ideas[2] : ideas.find(idea => idea.style === shown.style) ?? ideas[0]
  const patch = <K extends keyof Config>(key: K, value: Config[K]) => setConfig(other => ({ ...other, [key]: value }))
  const dirty = generated !== null && config !== generated

  function generate(event: FormEvent) {
    event.preventDefault()
    if (!dimensionsValid(config)) return
    setGenerated(config)
  }
  function addToBrief(event: FormEvent) {
    event.preventDefault()
    const prompt = chatInput.trim()
    if (!prompt) return
    const brief = [config.vision.trim(), prompt].filter(Boolean).join('\n')
    if (brief.length > 2000) {
      setChat(entries => [...entries, { prompt, reply: 'The brief is full. Trim it in Form mode before adding more details.' }])
    } else {
      patch('vision', brief)
      setChat(entries => [...entries, { prompt, reply: entries.length === 0
        ? 'Added to your design brief. What rooms, materials, or outdoor spaces would you like to include?'
        : 'Added to your design brief. You can review dimensions and style in Form mode, or generate the illustrative concept now.' }])
      setChatInput('')
    }
    requestAnimationFrame(() => { if (chatLog.current) chatLog.current.scrollTop = chatLog.current.scrollHeight })
  }
  function useIdea(idea: typeof ideas[number]) {
    const next = { ...config, style: idea.style, type: idea.type }
    setConfig(next)
    if (dimensionsValid(next)) setGenerated(next)
    preview.current?.focus()
  }
  function save() {
    if (!generated || saved === generated) return
    onSave({ title: generated.vision.trim().split('\n')[0].slice(0, 90) || `${matched.name} Concept`, image: asset(matched.image), type: generated.type, brief: [
      generated.vision.trim(), `${generated.type} · ${generated.style} · ${generated.floors}`,
      `${generated.length} × ${generated.width} ft (${number.format(areaOf(generated))} sq ft)`, generated.requirements.trim(),
    ].filter(Boolean).join('\n') })
    setSaved(generated)
  }

  return <div hidden={!active} id="design-studio">
    <section className="relative isolate flex min-h-[179px] items-center overflow-hidden border-b border-[#e6dcc8] bg-[#faf7ee]">
      <Art name="villa" className="absolute inset-y-0 right-0 hidden h-full w-[47%] object-[center_51%] md:block" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#faf7ee_0%,#faf7ee_55%,#faf7ee00_73%)]" />
      <div className="relative mx-auto w-full max-w-[1720px] px-5 py-7 sm:px-[5.1%]">
        <p className="flex items-center gap-2 text-sm font-bold text-rust before:h-px before:w-5 before:bg-current">AI DESIGN STUDIO</p>
        <h1 tabIndex={-1} id="studio-heading" className="mt-1 max-w-[650px] font-display text-[clamp(2.35rem,3.85vw,4.1rem)] leading-[1.12] font-bold tracking-[-.04em] text-forest">Bring Your Vision to Life.</h1>
        <p className="mt-2 max-w-[520px] text-base leading-[1.35] lg:text-[18px]">Describe your concept, specify dimensions, and preview architectural concepts, floor plans, and design ideas for civil engineering review.</p>
      </div>
    </section>
    <div className="mx-auto max-w-[1720px] px-4 pt-4 pb-8 sm:px-[3.5%]">
      <div className="grid items-stretch gap-3.5 xl:grid-cols-2">
        <section className={`${panel} flex flex-col gap-1.5`} aria-labelledby="configure-heading">
          <h2 id="configure-heading" className="font-display text-xl font-bold tracking-tight">Configure Your Design</h2>
          <div className="grid grid-cols-2" role="group" aria-label="Design input mode">
            {modes.map(([label, path], index) => <button key={label} type="button" aria-pressed={mode === label} onClick={() => setMode(label)} className="group flex min-h-11 min-w-0 items-center rounded-md text-sm font-semibold">
              <span className={`flex min-h-8 w-full items-center justify-center gap-2 border px-2 py-1 ${index === 0 ? 'rounded-l-md' : 'rounded-r-md'} ${mode === label ? 'border-forest bg-forest text-white' : 'border-[#d6ccb9] bg-[#f5f1e5] text-ink group-hover:bg-[#eee9da]'}`}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"><path d={path} /></svg>{label}
              </span>
            </button>)}
          </div>
          {mode === 'Form' ? <form onSubmit={generate} className="flex flex-1 flex-col gap-2">
          <label className="grid gap-1 text-sm font-bold">Describe your design vision
            <textarea className={`${field} resize-y leading-tight placeholder:text-[#615d53]`} rows={2} placeholder="Describe the space you want to create… e.g., a contemporary 4-bedroom villa with open-concept living, a cantilevered terrace, and natural stone accents." value={config.vision} onChange={e => patch('vision', e.target.value)} maxLength={2000} />
          </label>
          <Choice label="Project Type" options={types} value={config.type} onChange={type => patch('type', type)} />
          <div className="grid gap-x-4 gap-y-2 sm:grid-cols-2">
            <fieldset className="min-w-0">
              <legend className="mb-1 text-sm font-bold">Plot Dimensions</legend>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                {([['Length', 'length'], ['Width', 'width']] as const).map(([label, key]) => <label key={key} className="flex items-center gap-1 text-sm">{label} (ft)<input required min=".1" max="10000" step="any" type="number" inputMode="decimal" value={config[key]} onChange={e => patch(key, e.target.value)} className={`${field} max-w-[48px] px-1.5 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none`} /></label>)}
                <output className="text-sm text-[#514d43]">Total Area: {dimensionsValid(config) ? `${number.format(areaOf(config))} sq ft` : '—'}</output>
              </div>
            </fieldset>
            <label className="grid content-start gap-1 text-sm font-bold">Architectural Style
              <span className="relative block"><Art name={ideas.find(idea => idea.style === config.style)?.image ?? 'villa'} className="pointer-events-none absolute inset-y-0 left-1.5 my-auto size-7 overflow-hidden rounded object-cover text-[0px]!" /><select value={config.style} onChange={e => patch('style', e.target.value as Config['style'])} className={`${field} pl-10`}>{ideas.map(idea => <option key={idea.style}>{idea.style}</option>)}</select></span>
            </label>
            <Choice label="Number of Floors" options={floors} value={config.floors} onChange={value => patch('floors', value)} />
            <label className="grid content-start gap-1 text-sm font-bold">Additional Requirements
              <textarea value={config.requirements} onChange={e => patch('requirements', e.target.value)} rows={2} className={`${field} resize-y leading-tight`} />
            </label>
          </div>
          <button type="submit" className={`${primary} mt-auto`}>Generate My Design <span className="text-[#ffc49c]"><Arrow /></span></button>
          </form> : <div className="flex flex-1 flex-col gap-2">
            <p className="text-sm text-[#514d43]">Guided chat preview · No live AI is connected.</p>
            <div ref={chatLog} role="log" aria-label="Design brief chat" className="grid max-h-48 min-h-32 content-start gap-2 overflow-y-auto rounded-md border border-[#ded4c1] bg-[#f5f1e5] p-3 text-sm">
              <p className="max-w-[90%] rounded-lg bg-[#e7ede2] px-3 py-2 text-ink">Tell me what you’d like to build. I’ll add your notes to the design brief.</p>
              {chat.map(({ prompt, reply }, index) => <div key={index} className="grid min-w-0 gap-2"><p className="max-w-[90%] justify-self-end rounded-lg bg-forest px-3 py-2 break-words text-white"><span className="sr-only">You: </span>{prompt}</p><p className="max-w-[90%] rounded-lg bg-[#e7ede2] px-3 py-2 text-ink">{reply}</p></div>)}
            </div>
            <form onSubmit={addToBrief} className="flex gap-2">
              <input aria-label="Describe your idea in chat" value={chatInput} maxLength={600} onChange={event => setChatInput(event.target.value)} placeholder="Describe your idea…" className={field} />
              <button type="submit" className={`${outline} shrink-0 px-3 disabled:opacity-50`} disabled={!chatInput.trim()}>Add to brief</button>
            </form>
            <button type="button" onClick={generate} disabled={!dimensionsValid(config)} className={`${primary} mt-auto disabled:opacity-50`}>Generate My Design <Arrow /></button>
          </div>}
        </section>

        <section className={`${panel} flex flex-col gap-2.5`} aria-labelledby="preview-heading">
          <h2 ref={preview} tabIndex={-1} id="preview-heading" className="font-display text-xl font-bold tracking-tight">Design Generation &amp; Preview Area</h2>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#e0d5c2] bg-[#f5f1e5] px-2.5 py-1.5 text-sm font-bold">
            Generated Concept Preview
            <span role="status" className="rounded-full bg-[#dce7dc] px-2 py-0.5 text-xs text-[#204332]">{dirty ? 'Changes not applied' : saved === generated && generated ? 'Saved to My Projects' : generated ? 'Concept ready' : 'Ready to Generate'}</span>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <Art name={matched.image} className="aspect-[1.42] w-full rounded-lg" />
            <div className="aspect-[1.42] overflow-hidden rounded-lg border border-[#d6ccb9]"><FloorPlan config={shown} /></div>
          </div>
          <p className="text-sm leading-snug text-[#514d43]">{generated ? `${number.format(areaOf(shown))} sq ft · ${shown.floors} · ${shown.style}. ` : ''}Illustrative draft, not live AI. Review with a licensed civil engineer.</p>
          <div className="mt-auto grid gap-2 border-t border-[#e0d5c2] pt-2.5 sm:grid-cols-3">
            <button type="button" disabled={!generated || saved === generated} onClick={save} className={`${outline} disabled:cursor-default disabled:border-[#8c9a90] disabled:bg-transparent disabled:text-[#506459]`}>{saved === generated && generated ? 'Design Saved' : 'Save Design'}</button>
            <button type="button" onClick={() => { inspiration.current?.scrollIntoView({ block: 'nearest' }); inspiration.current?.focus({ preventScroll: true }) }} className={outline}>Explore Design Ideas</button>
            <button type="button" onClick={onConnect} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-[#a64022] px-2 text-center text-sm leading-tight font-bold text-white">Connect with an Engineer <Arrow /></button>
          </div>
        </section>
      </div>
      <section ref={inspiration} tabIndex={-1} className="mt-7 grid gap-3 min-[1160px]:grid-cols-[17.4%_1fr]" aria-labelledby="inspiration-heading">
        <div className="relative pl-4 before:absolute before:top-3 before:left-0 before:h-px before:w-3 before:bg-rust">
          <h2 id="inspiration-heading" className="font-display text-lg font-bold">Design Inspiration</h2>
          <p className="mt-1 text-sm leading-snug text-[#49463b]">Explore community concepts &amp; architectural styles</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 min-[1160px]:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {ideas.map(idea => <button type="button" key={idea.style} onClick={() => useIdea(idea)} className="min-w-0 overflow-hidden rounded-[9px] border border-[#ded4c1] bg-[#fbf8ef] text-left shadow-sm hover:bg-[#f0ecdf]">
            <Art name={idea.image} className="h-[102px] w-full" />
            <span className="flex min-h-11 items-center justify-between gap-1.5 px-2.5 py-1.5"><span><strong className="block text-sm leading-tight">{idea.name}</strong><span className="block text-sm leading-tight text-[#514d43]">{idea.caption}</span></span><span className="text-forest"><Arrow /></span></span>
          </button>)}
        </div>
      </section>
    </div>
  </div>
}

