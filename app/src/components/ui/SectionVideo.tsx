type Props = {
  src: string;
  title?: string;
  className?: string;
};

export function SectionVideo({ src, title, className = "" }: Props) {
  return (
    <figure className={`overflow-hidden rounded-xl border border-slate-200 bg-black shadow-sm ${className}`}>
      <video
        controls
        className="w-full max-h-[min(70vh,480px)]"
        preload="metadata"
        playsInline
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {title ? (
        <figcaption className="bg-slate-50 px-3 py-2 text-center text-xs text-slate-600">
          {title}
        </figcaption>
      ) : null}
    </figure>
  );
}
