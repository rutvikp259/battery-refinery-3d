// Balanced 60-30-10 Color System (60% Canvas, 30% Structure/Panels, 10% Accent Pop)
export const THEMES = {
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
};
