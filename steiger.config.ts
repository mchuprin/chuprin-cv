import { defineConfig } from 'steiger'
import fsd from '@feature-sliced/steiger-plugin'

export default defineConfig([
    ...fsd.configs.recommended,
    // Keep Next.js from treating the FSD layers as routing directories.
    {
        files: ['./src/_app/**', './src/_pages/**'],
        rules: { 'fsd/typo-in-layer-name': 'off' }
    },
    // App providers and global styles are segments, not independent slices.
    {
        files: ['./src/_app/providers/**', './src/_app/styles/**'],
        rules: { 'fsd/no-segmentless-slices': 'off' }
    },
    // Collection names (projects, skills) match the public terminal commands.
    {
        files: ['./src/entities/{projects,skills}/**'],
        rules: { 'fsd/inconsistent-naming': 'off' }
    },
    // This single-page CV composes its sections and layout widgets exactly once.
    {
        files: [
            './src/entities/{contact,cv,experience,projects,skills,whoami}/**',
            './src/features/locale-switcher/**',
            './src/widgets/{command-palette,footer,header,horizontal-tabs,sidebar,terminal-input}/**'
        ],
        rules: { 'fsd/insignificant-slice': 'warn' }
    }
])
