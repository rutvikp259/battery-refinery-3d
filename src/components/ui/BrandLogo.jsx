/*!
 * SPDX-License-Identifier: Apache-2.0
 * Author: Rutvik Patel (https://github.com/rutvikp259/battery-refinery-3d)
 */
/**
 * Custom Battery Recycling geometric logo emblem (rounded battery silhouette
 * framed by closed-loop circular recovery arrows). Inherits `currentColor`.
 */
export default function BrandLogo({ className = 'w-5 h-5' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Positive battery terminal cap */}
      <rect x="9.5" y="2.5" width="5" height="2" rx="0.8" fill="currentColor" />
      {/* Outer battery body */}
      <rect
        x="6.25"
        y="5"
        width="11.5"
        height="16.5"
        rx="2.6"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      {/* Closed-loop recycling arc arrows inside cell */}
      <path
        d="M9.1 11.4A3.4 3.4 0 0 1 14.9 10.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15.4 9.1L15.1 11.2L13.1 10.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.9 15.1A3.4 3.4 0 0 1 9.1 15.9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M8.6 17.4L8.9 15.3L10.9 15.7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
