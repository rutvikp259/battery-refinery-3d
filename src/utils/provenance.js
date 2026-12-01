/*!
 * SPDX-License-Identifier: Apache-2.0
 * Battery Recycling — 3D Process Guide
 * Original Author: Rutvik Patel
 * Repository: https://github.com/rutvikp259/battery-refinery-3d
 */

export const PROVENANCE = Object.freeze({
  project: 'Battery Recycling — 3D Process Guide',
  author: 'Rutvik Patel',
  repository: 'https://github.com/rutvikp259/battery-refinery-3d',
  license: 'Apache-2.0',
  year: 2026,
});

let loggedOnce = false;

export function logProvenanceBanner() {
  if (loggedOnce || typeof window === 'undefined' || typeof console === 'undefined') return;
  loggedOnce = true;

  try {
    console.info(
      '%c Battery Recycling 3D %c Original work by Rutvik Patel · Apache-2.0 · github.com/rutvikp259/battery-refinery-3d ',
      'background:#164228;color:#B9F12F;font-weight:700;padding:3px 8px;border-radius:6px 0 0 6px;',
      'background:#0F172A;color:#F8FAFC;font-weight:500;padding:3px 8px;border-radius:0 6px 6px 0;'
    );
  } catch {
    // ignore restricted console environments
  }
}
