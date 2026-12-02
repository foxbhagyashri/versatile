export default function Wordmark() {
  return (
    <div
      aria-hidden="true"
      className="select-none overflow-hidden px-4 py-4 text-center font-display text-[clamp(56px,15vw,260px)] font-black leading-none tracking-tight text-transparent sm:px-6 sm:py-6 lg:px-[72px]"
      style={{
        backgroundImage:
          "linear-gradient(180deg, #001e5e 0%, rgba(235,2,5,0.22) 100%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
      }}
    >
      DESIGNHUB
    </div>
  );
}