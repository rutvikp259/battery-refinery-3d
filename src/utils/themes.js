/*!
 * SPDX-License-Identifier: Apache-2.0
 * Author: Rutvik Patel (https://github.com/rutvikp259/battery-refinery-3d)
 */
// Balanced 60-30-10 Color System (60% Canvas, 30% Structure/Panels, 10% Accent Pop)
export const THEMES = {
  eclipse: {
    id: 'eclipse',
    name: 'Void · Violet · Copper',
    isDark: true,
    swatches: ['#000000', '#1C0F29', '#E57E38'],
    vars: {
      '--bg-page': '#000000',       // 60% Pitch Void Black
      '--bg-alt': '#09060E',
      '--bg-card': '#100918',
      '--bg-deep': '#1C0F29',       // 30% Deep Violet Plum
      '--bg-deep-soft': '#2A173E',
      '--text-main': '#F8FAFC',
      '--text-muted': '#C4B5D6',
      '--text-on-deep': '#F8FAFC',
      '--text-on-deep-muted': '#D6C8E8',
      '--accent': '#E57E38',        // 10% Burnished Copper Amber
      '--accent-text': '#0E0703',
      '--accent-soft': '#27150A',
      '--accent-secondary': '#8B5CF6',
      '--border-line': '#251736',
      '--border-deep': '#3B2354',
    },
  },
  oat: {
    id: 'oat',
    name: 'Oat Milk · Forest · Tomato',
    isDark: false,
    swatches: ['#F3EFE4', '#164228', '#E84A33'],
    vars: {
      '--bg-page': '#F3EFE4',       // 60% Oat Milk
      '--bg-alt': '#EAE4D3',
      '--bg-card': '#FFFFFF',
      '--bg-deep': '#164228',       // 30% Forest Green
      '--bg-deep-soft': '#1F5736',
      '--text-main': '#143320',
      '--text-muted': '#476351',
      '--text-on-deep': '#F6F3EB',
      '--text-on-deep-muted': '#C2D9C9',
      '--accent': '#E84A33',        // 10% Tomato Red
      '--accent-text': '#FFFFFF',
      '--accent-soft': '#FDE5E0',
      '--accent-secondary': '#164228',
      '--border-line': '#D8D1BE',
      '--border-deep': '#255D3B',
    },
  },
  cobalt: {
    id: 'cobalt',
    name: 'Porcelain · Slate · Cobalt',
    isDark: false,
    swatches: ['#F5F7FC', '#0F172A', '#2563EB'],
    vars: {
      '--bg-page': '#F5F7FC',       // 60% Crisp Porcelain
      '--bg-alt': '#E8EEF8',
      '--bg-card': '#FFFFFF',
      '--bg-deep': '#0F172A',       // 30% Deep Slate Ink
      '--bg-deep-soft': '#1E293B',
      '--text-main': '#0F172A',
      '--text-muted': '#475569',
      '--text-on-deep': '#F8FAFC',
      '--text-on-deep-muted': '#CBD5E1',
      '--accent': '#2563EB',        // 10% Electric Cobalt
      '--accent-text': '#FFFFFF',
      '--accent-soft': '#DBEAFE',
      '--accent-secondary': '#0F172A',
      '--border-line': '#D7E0EF',
      '--border-deep': '#293954',
    },
  },
  blush: {
    id: 'blush',
    name: 'Blush Pink · Charcoal · Mint',
    isDark: false,
    swatches: ['#FBECEF', '#1F2227', '#38E5A2'],
    vars: {
      '--bg-page': '#FBECEF',       // 60% Blush Pink
      '--bg-alt': '#F5DFE4',
      '--bg-card': '#FFFFFF',
      '--bg-deep': '#1F2227',       // 30% Charcoal Ink
      '--bg-deep-soft': '#2D3138',
      '--text-main': '#1F2227',
      '--text-muted': '#595D66',
      '--text-on-deep': '#FBECEF',
      '--text-on-deep-muted': '#D4CBD0',
      '--accent': '#38E5A2',        // 10% Fresh Mint
      '--accent-text': '#10241C',
      '--accent-soft': '#DFFAF0',
      '--accent-secondary': '#1F2227',
      '--border-line': '#E8CFD5',
      '--border-deep': '#383C45',
    },
  },
  teal: {
    id: 'teal',
    name: 'Pearl · Midnight Teal · Lime',
    isDark: false,
    swatches: ['#F2F0E9', '#0B3048', '#B9F12F'],
    vars: {
      '--bg-page': '#F2F0E9',       // 60% Soft Pearl
      '--bg-alt': '#EAE7DD',
      '--bg-card': '#FFFFFF',
      '--bg-deep': '#0B3048',       // 30% Midnight Teal
      '--bg-deep-soft': '#12415E',
      '--text-main': '#0B3048',
      '--text-muted': '#4B6375',
      '--text-on-deep': '#F2F0E9',
      '--text-on-deep-muted': '#B5C8D6',
      '--accent': '#B9F12F',        // 10% Neon Lime
      '--accent-text': '#0B3048',
      '--accent-soft': '#E7F9B8',
      '--accent-secondary': '#0B3048',
      '--border-line': '#D8D4C8',
      '--border-deep': '#1D4D6B',
    },
  },
  navy: {
    id: 'navy',
    name: 'Midnight Navy · Powder · Sunflower',
    isDark: true,
    swatches: ['#0F172A', '#B0E0E6', '#FFDA03'],
    vars: {
      '--bg-page': '#0F172A',       // 60% Midnight Navy
      '--bg-alt': '#141F38',
      '--bg-card': '#1A2744',       // 30% Elevated Navy/Powder Structure
      '--bg-deep': '#1E3256',
      '--bg-deep-soft': '#28416E',
      '--text-main': '#F1F5F9',
      '--text-muted': '#B0E0E6',    // Powder Blue
      '--text-on-deep': '#F8FAFC',
      '--text-on-deep-muted': '#B0E0E6',
      '--accent': '#FFDA03',        // 10% Sunflower Yellow
      '--accent-text': '#0F172A',
      '--accent-soft': '#25375C',
      '--accent-secondary': '#B0E0E6',
      '--border-line': '#2D426B',
      '--border-deep': '#3E5B8F',
    },
  },
  obsidian: {
    id: 'obsidian',
    name: 'Obsidian · Emerald · Tide Cyan',
    isDark: true,
    swatches: ['#070B12', '#10B981', '#38BDF8'],
    vars: {
      '--bg-page': '#070B12',       // 60% Deep Obsidian
      '--bg-alt': '#0D1422',
      '--bg-card': '#121B2E',
      '--bg-deep': '#16233B',       // 30% Elevated Cyber Slate
      '--bg-deep-soft': '#1E2F4D',
      '--text-main': '#F1F5F9',
      '--text-muted': '#94A3B8',
      '--text-on-deep': '#F8FAFC',
      '--text-on-deep-muted': '#7DD3FC',
      '--accent': '#38BDF8',        // 10% Luminous Cyan
      '--accent-text': '#071422',
      '--accent-soft': '#16314A',
      '--accent-secondary': '#10B981',
      '--border-line': '#1E293B',
      '--border-deep': '#2C3F61',
    },
  },
  velvet: {
    id: 'velvet',
    name: 'Carbon · Burgundy · Rose',
    isDark: true,
    swatches: ['#121013', '#331424', '#FB7185'],
    vars: {
      '--bg-page': '#121013',       // 60% Warm Carbon Charcoal
      '--bg-alt': '#18141A',
      '--bg-card': '#1E1821',
      '--bg-deep': '#331424',       // 30% Deep Burgundy Wine
      '--bg-deep-soft': '#471D33',
      '--text-main': '#FAF5F7',
      '--text-muted': '#D6BDCB',
      '--text-on-deep': '#FAF5F7',
      '--text-on-deep-muted': '#E8CDD9',
      '--accent': '#FB7185',        // 10% Luminous Coral Rose
      '--accent-text': '#1B0912',
      '--accent-soft': '#331523',
      '--accent-secondary': '#F59E0B',
      '--border-line': '#312333',
      '--border-deep': '#52223B',
    },
  },
};
