import { defineConfig } from 'rollup'
import resolve from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import terser from '@rollup/plugin-terser'

export default defineConfig([
  {
    input: 'src/index.js',
    output: [
      {
        file: 'dist/sdk.js',
        format: 'umd',
        name: 'AntiFraudSDK',
        sourcemap: true,
        exports: 'named'
      },
      {
        file: 'dist/sdk.esm.js',
        format: 'esm',
        sourcemap: true,
        exports: 'named'
      }
    ],
    plugins: [resolve(), commonjs()]
  },
  {
    input: 'src/index.js',
    output: [
      {
        file: 'dist/sdk.min.js',
        format: 'umd',
        name: 'AntiFraudSDK',
        exports: 'named'
      },
      {
        file: 'dist/sdk.esm.min.js',
        format: 'esm',
        exports: 'named'
      }
    ],
    plugins: [resolve(), commonjs(), terser()]
  }
])
