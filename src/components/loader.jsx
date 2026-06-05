/**
 * Reusable loading spinner.
 *
 * @param {string} label  Text shown under the spinner (default "Loading...").
 * @param {string} className  Extra classes for the wrapper (e.g. min-height).
 */
export default function Loader({ label = "Loading...", className = "" }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 py-16 text-[#31323b] ${className}`}
    >
      <span className="w-8 h-8 rounded-full border-4 border-gray-200 border-t-[#378cef] animate-spin" />
      {label && <p className="text-sm font-medium">{label}</p>}
    </div>
  );
}
