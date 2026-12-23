import { useEffect, useRef } from "react";
import { X } from "lucide-react";

// Add your video at this path, or update it to match your filename.
export const HOW_IT_WORKS_VIDEO = "/videos/how-it-works.mp4";

export function VideoDialog({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    const closeOnEscape = () => onClose();
    element.addEventListener("cancel", closeOnEscape);
    return () => element.removeEventListener("cancel", closeOnEscape);
  }, [onClose]);

  return (
    <dialog
      ref={dialog}
      aria-label="How CIVIME works video"
      className="fixed inset-0 m-auto w-[min(92vw,900px)] max-w-none rounded-2xl border border-white/20 bg-[#faf8f4] p-3 text-white shadow-2xl backdrop:bg-black/70 sm:p-5"
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
      onClose={onClose}
    >
      <div className="mb-3 flex justify-end">
        <button type="button" onClick={onClose} aria-label="Close video" className="rounded-full p-2 hover:bg-white/10">
          <X size={22} />
        </button>
      </div>
      <video className="aspect-video w-full rounded-lg bg-black" controls playsInline src={HOW_IT_WORKS_VIDEO}>
        Your browser does not support embedded video.
      </video>
    </dialog>
  );
}
