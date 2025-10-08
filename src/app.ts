import fs from 'node:fs'
import { join } from 'node:path'
import { env } from './env.ts'

const subFolders = fs.readdirSync(env.INPUT_PATH, { withFileTypes: true }).filter(dirent => dirent.isDirectory()).map(dirent => dirent.name)

for(const folder of subFolders.filter(folder => !env.IGNORE_FOLDERS.includes(folder))) {
    const folderPath = join(env.INPUT_PATH, folder)
    for(const file of fs.readdirSync(folderPath, { withFileTypes: true }).filter(dirent => dirent.isFile())) {
        const filePath = join(folderPath, file.name)
        const fileName = filePath.split("\\").slice(-1)[0]
        const renamedFile = `${env.PREFIX}${fileName}`
        const renamedFilePath = join(folderPath, renamedFile)
        if(!file.name.startsWith(env.PREFIX)){
            fs.renameSync(filePath, renamedFilePath)
            console.log(`renammed ${filePath} to ${renamedFilePath}`)
        }else{
             console.log(`file already renammed: skipped ${filePath}`)
        }
    }
}