import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/entry.txt',
  "One star. My human's mouse gets a little mat. I bring one that twitches and she finishes Zoom on the kitchen counter.",
  'utf8',
);
