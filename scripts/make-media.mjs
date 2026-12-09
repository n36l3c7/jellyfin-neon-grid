// Generates the placeholder media library for the local test server.
// Every file is the same short black clip; names follow the Jellyfin naming
// rules so the metadata providers can identify each title.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { localDir } from './lib/env.mjs';

const MOVIES = [
  'Alien (1979)', 'Aliens (1986)', 'Alien 3 (1992)',
  'The Matrix (1999)', 'The Matrix Reloaded (2003)', 'The Matrix Revolutions (2003)',
  'Mad Max (1979)', 'Mad Max 2 (1981)', 'Mad Max Fury Road (2015)',
  'Dune (2021)', 'Dune Part Two (2024)',
  'Blade Runner (1982)', 'Blade Runner 2049 (2017)',
  'Interstellar (2014)', 'Arrival (2016)', 'Drive (2011)',
  'The Grand Budapest Hotel (2014)', 'Paddington (2014)', 'Inception (2010)',
  'Ex Machina (2014)', 'Akira (1988)', 'Ghost in the Shell (1995)', 'Her (2013)', 'Tron Legacy (2010)'
];

// Show folder -> episodes per season.
const SHOWS = {
  'Dark (2017)': [4, 3],
  'Severance (2022)': [4, 3],
  'The Expanse (2015)': [4, 3],
  'Chernobyl (2019)': [5],
  'Arcane (2021)': [3, 3]
};

const mediaDir = resolve(localDir, 'media');
const clip = resolve(localDir, 'clip.mp4');

function pad(number) {
  return String(number).padStart(2, '0');
}

function makeClip() {
  if (existsSync(clip)) {
    return;
  }
  // Ten minutes at one frame per second: long enough for Jellyfin to keep
  // resume positions, small enough to copy dozens of times.
  const result = spawnSync('ffmpeg', [
    '-v', 'error', '-y',
    '-f', 'lavfi', '-i', 'color=c=black:s=320x180:r=1',
    '-f', 'lavfi', '-i', 'anullsrc=r=22050:cl=mono',
    '-t', '600', '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '16k', '-movflags', '+faststart', clip
  ], { stdio: 'inherit' });
  if (result.status !== 0) {
    throw new Error('ffmpeg failed to create the placeholder clip. Is ffmpeg installed and on PATH?');
  }
}

function place(directory, fileName) {
  mkdirSync(directory, { recursive: true });
  const target = resolve(directory, fileName);
  if (!existsSync(target)) {
    copyFileSync(clip, target);
    return 1;
  }
  return 0;
}

mkdirSync(localDir, { recursive: true });
makeClip();

let created = 0;
for (const movie of MOVIES) {
  created += place(resolve(mediaDir, 'movies', movie), `${movie}.mp4`);
}
for (const [show, seasons] of Object.entries(SHOWS)) {
  const title = show.replace(/ \(\d{4}\)$/, '');
  seasons.forEach((episodes, seasonIndex) => {
    for (let episode = 1; episode <= episodes; episode++) {
      const season = pad(seasonIndex + 1);
      created += place(resolve(mediaDir, 'shows', show, `Season ${season}`), `${title} S${season}E${pad(episode)}.mp4`);
    }
  });
}

console.log(`Media ready in ${mediaDir}: ${MOVIES.length} movies, ${Object.keys(SHOWS).length} shows, ${created} new files.`);
