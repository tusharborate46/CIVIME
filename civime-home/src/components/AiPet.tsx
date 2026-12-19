import { useState } from "react";
import { Bot, X } from "lucide-react";

export function AiPet() {
  const [open, setOpen] = useState(false);

  return (
    <aside className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6" aria-label="CIVIME AI helper">
      {open && (
        <section className="w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#ded6c9] bg-[#fbf9f4] text-[#292b27] shadow-[0_16px_48px_#14231d30]" aria-label="AI helper popup">
          <header className="flex items-center justify-between bg-[#203b30] px-4 py-3 text-white">
            <span className="flex items-center gap-2"><Bot size={19} aria-hidden="true" />
              { <h4>CIVIME</h4>}
            </span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close AI helper" className="rounded-full p-1 hover:bg-white/10"><X size={18} /></button>
          </header>
          <div className="min-h-28 p-4">
            {/* TODO: Add your app download guidance here. */}
          </div>
          <footer className="border-t border-[#ded6c9] p-3">
            {/* TODO: Add your app download link here. */}
            <a href="" onClick={(event) => event.preventDefault()} className="block rounded-xl bg-[#203b30] px-4 py-2.5 text-center text-sm font-semibold text-white">
              {/* TODO: Add your download button label here. */}
            </a>
          </footer>
        </section>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close AI helper" : "Open AI helper"}
        aria-expanded={open}
        className="grid size-14 place-items-center rounded-full border-2 border-[#f5f2eb] bg-[#203b30] text-[#f5d5ae] shadow-lg transition hover:-translate-y-1 hover:bg-[#2b5141] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203b30]"
      >
        <Bot size={27} aria-hidden="true" />
      </button>
    </aside>
  );
}
