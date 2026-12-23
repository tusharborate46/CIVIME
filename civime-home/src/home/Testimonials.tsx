import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { Blueprint, Icon } from "../components/Artwork";
import { shell } from "../styles/classes";

const testimonials = [
  {
    number: '01',
    perspective: 'Customer Perspective',
    quote: 'Finding the right professional for a project can be challenging. CIVIME brings project requirements and professional expertise together in one place, making it easier to explore suitable options and get started.',
    name: 'Swapnpurti Associates',
    role: 'Customer / Project Client',
  },
  {
    number: '02',
    perspective: 'Engineer Perspective',
    quote: 'CIVIME offers a useful way for engineering professionals to connect with clients and understand their project requirements. Clear communication and better project information can make the entire process smoother.',
    name: 'Saurabh Rajguru',
    role: 'Engineer / Engineering Professional',
  },
];

type TestimonialReview = (typeof testimonials)[number];

function TestimonialCard({ review, primary }: { review: TestimonialReview; primary: boolean }) {
  // Keep the original responsive footprint so the photo and its overlap stay anchored.
  return <div className="grid">
    {[true, false].map(layoutOnly => <figure key={String(layoutOnly)} aria-hidden={layoutOnly || undefined} aria-describedby={layoutOnly ? undefined : 'testimonials-disclaimer'} className={`relative col-start-1 row-start-1 min-w-0 rounded-[22px] border px-4 xl:px-5 ${layoutOnly
      ? `invisible ${primary ? 'py-3.5 xl:py-4' : 'py-3'}`
      : `backdrop-blur-md transition-[border-color,box-shadow,translate] duration-300 ease-out motion-safe:hover:-translate-y-0.5 ${primary ? 'self-start py-1.25 lg:self-end' : 'self-end py-1.75'}`
    } ${primary
      ? 'border-bronze/45 border-t-[#c9ad88]/65 bg-[#264135]/92 bg-[radial-gradient(ellipse_at_10%_0%,#e8d3ad17,transparent_64%)] text-[#faf9f5] shadow-[inset_0_1px_0_#ffffff18,0_18px_38px_-20px_#091b14b3] hover:border-[#c9ad88] hover:shadow-[0_22px_44px_-20px_#091b14cc]'
      : 'border-[#dfc6a7] border-t-[#f4e5ce] bg-[#f5f2eb]/96 bg-[linear-gradient(150deg,#faf9f5,transparent_66%,#c5a17920)] text-forest shadow-[inset_0_1px_0_#ffffffdf,0_14px_34px_-18px_#0c2118b3] hover:border-bronze hover:shadow-[0_19px_38px_-18px_#0c2118c7]'
    }`}>
      <div className={`flex items-center justify-between gap-3 ${layoutOnly ? 'mb-1.5' : primary ? 'mb-0.5' : 'mb-1'}`}>
        <svg viewBox="0 0 36 26" fill="currentColor" aria-hidden="true" className={primary ? 'h-7 w-9 text-[#e6c5a0]' : 'h-5 w-7 text-[#8c5c35]'}><path d="M14 2C6 5 2 11 2 17a6 6 0 1 0 12-1c0-3-2-5-5-5 1-3 3-6 6-8Zm18 0c-8 3-12 9-12 15a6 6 0 1 0 12-1c0-3-2-5-5-5 1-3 3-6 6-8Z" /></svg>
        <span className={`mr-auto text-xs leading-snug font-semibold tracking-[.08em] uppercase ${primary ? 'text-[#f1d6b6]' : 'text-[#68472e]'}`}>{review.perspective}</span>
        <span className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold tracking-[.12em] tabular-nums ${primary ? 'border-bronze/60 text-[#f1d6b6]' : 'border-[#d5b693] text-[#68472e]'}`}><span className="sr-only">Review </span>{review.number}</span>
      </div>
      <blockquote className={`font-editorial ${primary ? 'tracking-[-.01em]' : ''} ${layoutOnly
        ? (primary ? 'text-[clamp(1.125rem,1.63vw,1.4rem)] leading-[1.38]' : 'text-[clamp(1rem,1.34vw,1.125rem)] leading-[1.37]')
        : (primary ? 'text-[clamp(.9375rem,calc(1.5vw-.0625rem),1.2125rem)] leading-[1.21]' : 'text-[clamp(.9375rem,1.25vw,1.0625rem)] leading-[1.24]')
      }`}><p>{review.quote}</p></blockquote>
      <figcaption className={`border-t ${layoutOnly ? 'mt-2 pt-2' : primary ? 'mt-0.75 pt-0.5' : 'mt-1.5 pt-1'} ${primary ? 'border-bronze/40' : 'border-[#d9c4a9]'}`}>
        <p className="text-base leading-snug font-bold">{review.name}</p>
        <p className={`text-sm leading-snug ${layoutOnly ? 'mt-1' : 'mt-0.5'} ${primary ? 'text-[#efe1cf]' : 'text-[#534a3f]'}`}>{review.role}</p>
      </figcaption>
    </figure>)}
  </div>
}

export function Testimonials() {
  const section = useRef<HTMLElement>(null)
  const [photoFailed, setPhotoFailed] = useState(false)

  useEffect(() => {
    const element = section.current
    if (!element || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const animations: Animation[] = []
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.querySelectorAll('[data-testimonial-reveal]').forEach((block, index) => {
        animations.push(block.animate([{ transform: 'translateY(9px)' }, { transform: 'translateY(0)' }], {
          duration: 580, delay: index * 55, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards',
        }))
      })
      observer.disconnect()
    }, { threshold: 0.12 })
    observer.observe(element)
    return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()) }
  }, [])

  return <section ref={section} id="testimonials" aria-labelledby="testimonials-title" className={`${shell} relative isolate mt-10 overflow-hidden rounded-[26px] border border-[#526354] bg-forest bg-[radial-gradient(ellipse_at_6%_0%,#435b4b,transparent_60%),radial-gradient(ellipse_at_88%_35%,#b9956c25,transparent_45%),linear-gradient(125deg,#203b30,#132a21)] px-4 py-3 text-[#faf9f5] shadow-[0_18px_44px_-25px_#203b3066] sm:px-6 xl:rounded-[32px] xl:px-8 xl:py-4`}>
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] top-px -z-10 h-px bg-[linear-gradient(90deg,transparent,#d7b58c66,transparent)]" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,#f5e1c01a_1px,transparent_1px),linear-gradient(#f5e1c01a_1px,transparent_1px)] bg-size-[34px_34px] [mask-image:linear-gradient(35deg,#000,transparent_64%)]" />
    <div aria-hidden="true" data-testimonial-reveal className="pointer-events-none absolute -bottom-4 -left-10 -z-10 w-[75%] max-w-[670px] [mask-image:linear-gradient(to_right,#000,transparent_94%)]">
      <Blueprint className="w-full text-[#dfc6a7]/25" />
    </div>
    <div className="grid items-start gap-x-5 gap-y-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.14fr)] lg:grid-cols-[minmax(238px,.94fr)_minmax(0,1.26fr)_minmax(0,1.48fr)] lg:grid-rows-[auto_1fr] xl:gap-x-6">
      <header data-testimonial-reveal className="min-w-0 lg:col-span-2">
        <p className="flex items-center gap-3 text-sm font-bold tracking-[.16em] text-[#f0d3b0] uppercase"><span aria-hidden="true" className="h-px w-8 bg-bronze" />Testimonials</p>
        <h2 id="testimonials-title" className="mt-2 font-editorial text-[clamp(1.875rem,3.8vw,3.45rem)] leading-[1.02] tracking-[-.038em]">Two Perspectives.<br /> <em className="text-[#f0d9bd]">One Better Connection.</em></h2>
        <p className="mt-2 text-sm leading-snug font-semibold text-[#faf9f5]">Customer &amp; Engineer Experiences</p>
        <p id="testimonials-disclaimer" className="mt-1 text-sm leading-snug text-[#f5f2eb]">Illustrative testimonials. Final wording pending approval.</p>
      </header>
      <div data-testimonial-reveal className="flex md:col-start-1 md:row-start-2 lg:self-end">
        <Link to="/contact#write-an-inquiry" className="group inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-full border border-bronze/65 border-t-[#e0bd93]/75 bg-[#faf9f5]/8 bg-[linear-gradient(155deg,#f5e9d92c,transparent_68%)] py-1 pr-1.5 pl-3 text-sm leading-snug font-semibold text-[#faf9f5] shadow-[inset_0_1px_0_#ffffff2b,0_7px_20px_-6px_#10251c80] backdrop-blur-md transition-[background-color,border-color,box-shadow,translate] duration-300 ease-out hover:border-[#e3c4a1] hover:bg-[#faf9f5]/16 hover:shadow-[inset_0_1px_0_#ffffff3b,0_10px_24px_-7px_#10251c99] focus-visible:outline-[#f2d1aa] motion-safe:hover:-translate-y-0.5 min-[320px]:whitespace-nowrap">
          Preview the Feedback Form
          <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full border border-bronze/65 bg-[#f3dfc6] text-forest shadow-[inset_0_1px_0_#ffffffb3] transition-colors duration-300 group-hover:bg-[#faf0e2]"><Icon name="arrow" size={16} className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5" /></span>
        </Link>
      </div>
      {testimonials.map(review => review.number === '01'
        ? <div key={review.number} data-testimonial-reveal className="min-w-0 md:col-start-1 md:row-start-3 lg:col-start-2 lg:row-start-2 lg:self-end"><TestimonialCard review={review} primary /></div>
        : <div key={review.number} data-testimonial-reveal className="min-w-0 md:col-start-2 md:row-span-3 md:row-start-1 md:self-end lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:self-start">
          <div className="relative z-10 mx-2 sm:mx-3"><TestimonialCard review={review} primary={false} /></div>
          <div className="relative -mt-4 rounded-[24px] border border-bronze/55 bg-[#79654f]/40 p-1 shadow-[inset_0_1px_0_#f5dac32b,0_14px_34px_-15px_#0b1f16b3]">
            <div className="aspect-[1.56] overflow-hidden rounded-[19px] bg-[#e9dac7] lg:aspect-[1.59]">
              {photoFailed
                ? <div className="grid h-full place-content-center justify-items-center gap-2 px-3 text-center text-sm font-medium text-forest"><Icon name="building" size={28} />Photograph unavailable</div>
                : <img src="/civime/directory-blueprint-team.webp" alt="Construction professionals reviewing project plans together" width={1080} height={720} loading="lazy" decoding="async" onError={() => setPhotoFailed(true)} className="h-full w-full object-cover object-[50%_56%]" />}
            </div>
          </div>
        </div>)}
    </div>
  </section>
}
