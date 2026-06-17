import React from 'react';
import PropTypes from 'prop-types';

/**
 * Mapping from a color name to Tailwind background and text utility classes.
 * @type {Record<string, { bg: string, text: string }>}
 */
const COLOR_MAP = {
  violet: { bg: 'bg-violet-100', text: 'text-violet-600' },
  indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600' },
  blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
  sky: { bg: 'bg-sky-100', text: 'text-sky-600' },
  teal: { bg: 'bg-teal-100', text: 'text-teal-600' },
  emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600' },
  green: { bg: 'bg-green-100', text: 'text-green-600' },
  amber: { bg: 'bg-amber-100', text: 'text-amber-600' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-600' },
  red: { bg: 'bg-red-100', text: 'text-red-600' },
  pink: { bg: 'bg-pink-100', text: 'text-pink-600' },
  rose: { bg: 'bg-rose-100', text: 'text-rose-600' },
  slate: { bg: 'bg-slate-100', text: 'text-slate-600' },
};

const DEFAULT_COLOR = { bg: 'bg-violet-100', text: 'text-violet-600' };

/**
 * A reusable admin dashboard stat tile.
 *
 * @param {object} props
 * @param {string} props.title  - Label displayed below the value (e.g. "Total Posts").
 * @param {string|number} props.value - The primary metric to display.
 * @param {React.ReactNode} props.icon - SVG element or emoji rendered inside the icon circle.
 * @param {string} props.color - Tailwind color key used to derive bg/text classes (e.g. "violet").
 * @returns {JSX.Element}
 */
function StatCard({ title, value, icon, color = 'violet' }) {
  const palette = COLOR_MAP[color] || DEFAULT_COLOR;

  return (
    <div
      className="flex items-center gap-4 rounded-xl bg-white p-6 shadow transition-shadow duration-200 hover:shadow-md"
      role="region"
      aria-label={title}
    >
      {/* Icon tile */}
      <span
        className={`${palette.bg} ${palette.text} flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl`}
        aria-hidden="true"
      >
        {icon}
      </span>

      {/* Metric */}
      <div className="min-w-0">
        <p className="truncate text-2xl font-bold text-gray-900">{value}</p>
        <p className="truncate text-sm text-gray-500">{title}</p>
      </div>
    </div>
  );
}

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.node.isRequired,
  color: PropTypes.string,
};

export default StatCard;
