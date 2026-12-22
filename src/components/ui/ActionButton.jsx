export default function ActionButton({
  onClick,
  disabled = false,
  children,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-accent/30 bg-accent/10 px-5 py-3 text-sm font-semibold text-accent transition-all hover:border-accent/60 hover:bg-accent/15 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
    >
      {children}
    </button>
  );
}