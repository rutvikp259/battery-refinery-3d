import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';

const root = process.cwd();
const expectedAudio = [
  '01-intro.mp3',
  '02-battery-types.mp3',
  '03-architecture.mp3',
  '04-degradation.mp3',
  '05-recycling.mp3',
  '06-extraction.mp3',
  '07-products.mp3',
  '08-second-life.mp3',
  '09-energy-products.mp3',
  '10-journey.mp3',
  '11-automation.mp3',
  '12-future.mp3',
];

for (const file of expectedAudio) {
  const fullPath = path.join(root, 'public', 'audio', file);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing audio track: ${fullPath}`);
  }
}

const distIndex = path.join(root, 'dist', 'index.html');
if (!fs.existsSync(distIndex)) {
  throw new Error('Missing production build output dist/index.html');
}

const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const [{ default: App }, { AppProvider }] = await Promise.all([
    vite.ssrLoadModule('/src/App.jsx'),
    vite.ssrLoadModule('/src/context/AppContext.jsx'),
  ]);

  const html = renderToString(React.createElement(App));
  const requiredIds = ['id="hero"', 'id="intro"', 'id="battery-types"'];
  for (const marker of requiredIds) {
    if (!html.includes(marker)) {
      throw new Error(`SSR output missing ${marker}`);
    }
  }

  const sections = [
    '/src/components/sections/BatteryAnatomy.jsx',
    '/src/components/sections/Degradation.jsx',
    '/src/components/sections/RecyclingProcess.jsx',
    '/src/components/sections/ChemicalExtraction.jsx',
    '/src/components/sections/MaterialRecovery.jsx',
    '/src/components/sections/SecondLife.jsx',
    '/src/components/sections/EnergyProducts.jsx',
    '/src/components/sections/SmartAutomation.jsx',
    '/src/components/sections/FutureScale.jsx',
  ];

  for (const modPath of sections) {
    const mod = await vite.ssrLoadModule(modPath);
    const out = renderToString(
      React.createElement(AppProvider, null, React.createElement(mod.default))
    );
    if (out.length < 100) {
      throw new Error(`SSR section rendered unexpectedly short HTML: ${modPath}`);
    }
  }

  console.log(
    `SMOKE_OK: audio=${expectedAudio.length}/12, ssrAppLen=${html.length}, lazySections=${sections.length}/9`
  );
} finally {
  await vite.close();
}
