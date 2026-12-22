import { CliCommand } from '@sidekick-coder/zenith-kit/server'
import { copyResources, generateIndex, tsdown, vite } from '@sidekick-coder/zenith-kit/build'

const program = new CliCommand()

async function expose() {
    await generateIndex({
        filename: 'src/server/expose.ts',
        folders: [
            'src/server/facades',
            'src/server/contracts',
        ],
    })

    await tsdown({
        entry: 'src/server/expose.ts',
        outDir: 'dist/expose-server',
        tsconfig: 'tsconfig.server.json',
        deps: { neverBundle: ['@sidekick-coder/zenith-kit', 'valibot'], },
    })

    await generateIndex({
        filename: 'src/shared/expose.ts',
        folders: [
            'src/shared/schemas',
            'src/shared/utils',
        ],
    })

    await tsdown({
        entry: 'src/shared/expose.ts',
        outDir: 'dist/expose-shared',
        tsconfig: 'tsconfig.shared.json',
        deps: { neverBundle: ['@sidekick-coder/zenith-kit'] }
    })

    await vite({
        name: 'expose',
        index: 'src/client/expose.ts',
        folders: ['src/client/utils'],
        outDir: 'dist/expose-client',
        tsconfig: 'tsconfig.client.json',
        externals: ['@sidekick-coder/zenith-kit'],
    })
}

async function server() {
    await tsdown({
        entry: [
            'src/server/index.ts',
            'src/server/events/*.ts',
        ],
        outDir: 'dist/server',
        tsconfig: 'tsconfig.server.json',
        minify: true,
        unbundle: true,
        dts: false
    })
}

program.
    name('build')
    .description('Builds the project')
    .option('-c, --contexts <contexts>', 'context to build')
    .action(async (options) => {
        let contexts = ['server', 'expose', 'client']

        if (options.contexts) {
            contexts = options.contexts.split(',')
        }

        if (contexts.includes('server')) {
            await server()
        }

        if (contexts.includes('expose')) {
            await expose()
        }
    })

program.parse(process.argv)




