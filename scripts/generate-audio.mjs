import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { audioScripts } from '../src/data/audioScripts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../public/audio');
fs.mkdirSync(outDir, { recursive: true });

const VOICE = 'en-IN-PrabhatNeural';

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function synthesizeToFile(tts, text, targetPath) {
  return new Promise((resolve, reject) => {
    const { audioStream } = tts.toStream(escapeXml(text));
    const writeStream = fs.createWriteStream(targetPath);

    audioStream.on('error', (err) => {
      writeStream.destroy();
      reject(err);
    });
    writeStream.on('error', reject);
    writeStream.on('finish', resolve);

    audioStream.pipe(writeStream);
  });
}

async function main() {
  for (const item of audioScripts) {
    const outPath = path.join(outDir, item.filename);
    if (fs.existsSync(outPath) && fs.statSync(outPath).size > 10240) {
      console.log(`Skipping ${item.filename} (already exists)`);
      continue;
    }
    const tts = new MsEdgeTTS({ connectionTimeoutMs: 15000, synthesisTimeoutMs: 60000 });
    await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    process.stdout.write(`Generating ${item.filename}... `);
    await synthesizeToFile(tts, item.script, outPath);
    tts.close();
    const sizeKb = Math.round(fs.statSync(outPath).size / 1024);
    console.log(`done (${sizeKb} KB)`);
  }

  console.log(`All ${audioScripts.length} narration files ready in ${outDir}`);
}

main().catch((err) => {
  console.error('TTS generation failed:', err);
  process.exit(1);
});
