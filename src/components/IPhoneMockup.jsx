export default function IPhoneMockup({ src, label }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="relative w-[240px] rounded-[40px] bg-black p-[10px] shadow-[0_0_60px_rgba(244,63,94,0.15)]"
        style={{ aspectRatio: "393 / 852" }}
      >
        <div className="relative w-full h-full overflow-hidden rounded-[32px] bg-background">
          <img
            src={src}
            alt={label}
            className="w-full h-full object-cover"
            draggable="false"
          />
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[90px] h-[22px] bg-black rounded-full pointer-events-none" />
        </div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[100px] h-[4px] bg-white/80 rounded-full pointer-events-none" />
      </div>
      <div className="mt-4 font-display font-semibold text-text-primary">
        {label}
      </div>
    </div>
  );
}
