/**
 * @file Configuration - Vitest
 * @module config/vitest
 * @see https://vitest.dev/config
 */

import Notifier from '#tests/reporters/notifier'
import { listExamples, listPackages, type Workspace } from '#utils/workspaces'
import pathe from '@flex-development/pathe'
import { ok } from 'devlop'
import ci from 'is-ci'
import type { LabelColor } from 'vitest'
import {
  defineConfig,
  type ConfigEnv,
  type TestProjectInlineConfiguration,
  type ViteUserConfig
} from 'vitest/config'
import type {
  BuiltinEnvironment,
  ResolveSnapshotPathHandlerContext
} from 'vitest/node'
import pkg from './package.json' with { type: 'json' }
import tsconfig from './tsconfig.json' with { type: 'json' }

export default defineConfig(config)

/**
 * Create a vitest configuration.
 *
 * @see {@linkcode ConfigEnv}
 * @see {@linkcode ViteUserConfig}
 *
 * @this {void}
 *
 * @param {ConfigEnv} env
 *  The configuration environment
 * @return {ViteUserConfig}
 *  The vitest configuration object
 */
function config(this: void, env: ConfigEnv): ViteUserConfig {
  /**
   * The list of workspaces.
   *
   * @const {ReadonlyArray<Workspace>} projects
   */
  const projects: readonly Workspace[] = [
    ...listPackages({ topological: true }),
    ...listExamples({ topological: true })
  ]

  return {
    test: {
      allowOnly: !ci,
      chaiConfig: {
        includeStack: true,
        showDiff: true,
        truncateThreshold: 0
      },
      clearMocks: true,
      coverage: {
        clean: true,
        cleanOnRerun: true,
        exclude: [
          '**/*.d.mts',
          '**/__fixtures__/',
          '**/__mocks__/',
          '**/__tests__/',
          '**/interfaces/',
          '**/types/',
          'examples/',
          'packages/docast/',
          'packages/docast-compiler-types/'
        ],
        ignoreClassMethods: [],
        include: ['examples/**/src/**/*.mts', 'packages/**/src/**/*.mts'],
        provider: 'v8',
        reportOnFailure: !ci,
        reporter: env.mode === 'reports'
          ? ['text']
          : ['html', 'json-summary', 'lcov', 'text'],
        reportsDirectory: './coverage',
        skipFull: false,
        thresholds: { 100: true, perFile: true }
      },
      fsModuleCache: true,
      globalSetup: [],
      include: ['**/__tests__/*.spec.mts'],
      mockReset: true,
      outputFile: {
        blob: pathe.join('.vitest-reports', env.mode + '.blob.json'),
        json: pathe.join('__tests__', 'reports', env.mode + '.json'),
        junit: pathe.join('__tests__', 'reports', env.mode + '.junit.xml')
      },
      passWithNoTests: true,
      projects: projects.flatMap((
        workspace: Workspace,
        groupOrder: number
      ): TestProjectInlineConfiguration[] => {
        const { customConditions } = tsconfig.compilerOptions

        /**
         * The path to the workspace root.
         *
         * @const {string} root
         */
        const root: string = pathe.join(workspace.parentPath, workspace.name)

        /**
         * The list of environments to test in.
         *
         * @const {BuiltinEnvironment[]} environments
         */
        const environments: BuiltinEnvironment[] = [
          'node',
          'happy-dom',
          'edge-runtime'
        ]

        if (env.mode === 'typecheck') {
          return [
            {
              extends: true as const,
              mode: env.mode,
              resolve: {
                conditions: customConditions,
                tsconfigPaths: true
              },
              root,
              ssr: { resolve: { conditions: customConditions } },
              test: {
                environmentOptions: {},
                name: { color: 'magenta', label: workspace.name },
                sequence: { groupOrder },
                setupFiles: [],
                typecheck: {
                  allowJs: false,
                  build: true,
                  checker: 'tsc',
                  enabled: true,
                  ignoreSourceErrors: false,
                  include: ['**/__tests__/*.spec-d.mts'],
                  only: true,
                  tsconfig: pathe.resolve(root, 'tsconfig.json')
                }
              }
            }
          ]
        }

        return environments.map((
          environment: BuiltinEnvironment
        ): TestProjectInlineConfiguration => {
          /**
           * The list of conditions to apply.
           *
           * @const {string[]} conditions
           */
          const conditions: string[] = Object.assign([], customConditions)

          /**
           * The color of the project name label.
           *
           * @var {LabelColor} color
           */
          let color: LabelColor

          /**
           * The project name label text.
           *
           * @var {string} label
           */
          let label: string = workspace.name + ':' + environment

          switch (environment) {
            case 'edge-runtime':
              color = 'magenta'
              break
            case 'happy-dom':
              // @ts-expect-error(2322): blueBright is a valid color.
              color = env.mode === 'typecheck' ? 'blueBright' : 'blue'
              conditions.unshift('browser')
              break
            default:
              color = 'blackBright' as LabelColor
              break
          }

          if (workspace.parentPath === 'examples') {
            label = pathe.join(workspace.parentPath, label)
          }

          return {
            extends: true as const,
            mode: env.mode === 'reports'
              ? env.mode
              : workspace.name === 'docast' || workspace.name.endsWith('-types')
              ? 'typecheck'
              : env.mode,
            resolve: {
              conditions,
              tsconfigPaths: true
            },
            root,
            ssr: { resolve: { conditions } },
            test: {
              env: { VITEST_ENVIRONMENT: environment },
              environment,
              environmentOptions: {},
              name: { color, label },
              sequence: { groupOrder },
              setupFiles: [],
              typecheck: {
                allowJs: false,
                build: true,
                checker: 'tsc',
                enabled: env.mode === 'typecheck',
                ignoreSourceErrors: false,
                include: ['**/__tests__/*.spec-d.mts'],
                only: true,
                tsconfig: pathe.resolve(root, 'tsconfig.json')
              }
            }
          }
        })
      }),
      reporters: JSON.parse(process.env['VITEST_UI'] ?? '0')
        ? [new Notifier(), ['tree']]
        : env.mode === 'reports'
        ? [['tree']]
        : [
          ci ? 'github-actions' : new Notifier(),
          'blob',
          'json',
          ['junit', { suiteName: pkg.name }],
          ['tree']
        ],
      /**
       * Store snapshots next to the directory of `file`.
       *
       * @this {void}
       *
       * @param {string} file
       *  The path to the test file
       * @param {string} extension
       *  The snapshot file extension
       * @param {ResolveSnapshotPathHandlerContext} context
       *  The snapshot path handler context
       * @return {string}
       *  The custom snapshot path
       */
      resolveSnapshotPath(
        this: void,
        file: string,
        extension: string,
        context: ResolveSnapshotPathHandlerContext
      ): string {
        const { VITEST_ENVIRONMENT: environment } = context.config.env

        ok(typeof environment === 'string', 'expected `VITEST_ENVIRONMENT`')
        ok(environment, 'expected `VITEST_ENVIRONMENT`')

        return pathe.resolve(
          pathe.dirname(pathe.dirname(file)),
          pathe.join('__snapshots__', environment),
          pathe.basename(file).replace(/\.spec.mts/, '') + extension
        )
      },
      restoreMocks: true,
      server: {
        deps: { // required to apply custom conditions to external deps.
          inline: [
            '@flex-development/pathe',
            '@flex-development/unist-util-inspect',
            'devlop'
          ]
        }
      },
      setupFiles: [],
      snapshotFormat: {
        printBasicPrototype: false,
        printFunctionName: true
      },
      snapshotSerializers: [],
      unstubEnvs: true,
      unstubGlobals: true
    }
  }
}
