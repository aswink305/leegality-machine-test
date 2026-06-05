import { LuPackageOpen } from "react-icons/lu";

/**
 * Reusable empty state.
 *
 * @param {string} title    Headline (default "No data found").
 * @param {string} message  Optional supporting line.
 * @param {string} className  Extra classes for the wrapper.
 */
export default function NoData({
  title = "No data found",
  message = "",
  className = "",
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 py-16 text-center text-gray-500 ${className}`}
    >
      <LuPackageOpen size={48} className="text-gray-300" />
      <p className="text-base font-semibold text-[#31323b]">{title}</p>
      {message && <p className="text-sm">{message}</p>}
    </div>
  );
}
