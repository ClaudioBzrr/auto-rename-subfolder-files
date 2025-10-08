import { writeFileSync} from 'node:fs'
import { fileURLToPath} from 'node:url'
import { dirname } from 'node:path'


const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const batFileName = 'auto-rename-files.bat'
writeFileSync(batFileName, `cd ${__dirname.replace('src','')} && npm run start`)