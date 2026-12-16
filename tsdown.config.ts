import { defineConfig } from 'tsdown'

export default defineConfig({
    entry: [
        'src/server/index.ts',
        'src/server/events/**/*.ts',
    ],
    outDir: 'dist/server',
    tsconfig: 'tsconfig.server.json',
    minify: true,
    unbundle: true,
    dts: false
})

