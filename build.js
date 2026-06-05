import { execSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const OUT_DIR = 'dist'
const OUT_FILE = 'auto-rename-files'
const OUT_EXE = `${OUT_FILE}.exe`
const SEA_BLOB = 'sea-prep.blob'
const SEA_CONFIG = 'sea-config.json'
const BUNDLE_FILE = join(OUT_DIR, 'app.cjs')
const NODE_EXE = join(process.env.ProgramFiles, 'nodejs', 'node.exe')

if (!existsSync(NODE_EXE)) {
    console.error('node.exe not found at', NODE_EXE)
    process.exit(1)
}

// 1. Bundle with Bun
console.log('[1/5] Bundling with Bun...')
mkdirSync(OUT_DIR, { recursive: true })
execSync(`bun build src/app.ts --outfile ${BUNDLE_FILE} --target node --format cjs`, { stdio: 'inherit' })

// 2. Generate SEA config
console.log('[2/5] Generating SEA config...')
writeFileSync(SEA_CONFIG, JSON.stringify({
    main: BUNDLE_FILE,
    output: SEA_BLOB,
    disableExperimentalSEAWarning: true
}))

// 3. Create SEA blob
console.log('[3/5] Creating SEA blob...')
execSync(`node --experimental-sea-config ${SEA_CONFIG}`, { stdio: 'inherit' })

// 4. Copy node.exe and inject blob
console.log('[4/5] Injecting blob into executable...')
copyFileSync(NODE_EXE, OUT_EXE)
execSync(`npx postject ${OUT_EXE} NODE_SEA_BLOB ${SEA_BLOB} --sentinel-fuse NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2`, { stdio: 'inherit' })

// 5. Cleanup
console.log('[5/5] Cleaning up...')
rmSync(SEA_CONFIG)
rmSync(SEA_BLOB)
rmSync(OUT_DIR, { recursive: true })

console.log(`\nDone! Executable created: ${OUT_EXE}`)
