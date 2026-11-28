export default function Wordmark() {
  return (
    <div
      aria-hidden="true"
      className="select-none overflow-hidden px-4 py-10 text-center font-display text-[clamp(56px,15vw,260px)] font-black leading-none tracking-tight text-transparent sm:px-6 lg:px-[72px]"
      style={{
        backgroundImage:
          "linear-gradient(180deg, #e8b8a5 0%, rgba(232,184,165,0.15) 100%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
      }}
    >
      DESIGNHUB
    </div>
  );
}