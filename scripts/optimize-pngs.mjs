import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { copyFile, mkdir, readdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { losslessCompressPng } from '@napi-rs/image';

const cache = '.cache/png-opt';
const options = {};
const { version } = createRequire(import.meta.url)('@napi-rs/image/package.json');
await mkdir(cache, { recursive: true });

for (const file of await readdir('dist', { recursive: true, withFileTypes: true })) {
  if (!file.isFile() || !file.name.toLowerCase().endsWith('.png')) continue;

  const path = join(file.parentPath, file.name);
  const input = await readFile(path);
  const key = createHash('sha256')
    .update(JSON.stringify([version, options]))
    .update(input)
    .digest('hex');
  const cached = join(cache, `${key}.png`);

  try {
    await copyFile(cached, path);
    console.log(`PNG cache hit: ${path}`);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    // Only publish the cache entry after optimization succeeds.
    const temp = `${cached}.${process.pid}.tmp.png`;
    await writeFile(temp, await losslessCompressPng(input, options));
    await rename(temp, cached);
    await copyFile(cached, path);
    console.log(`PNG optimized: ${path}`);
  }
}
