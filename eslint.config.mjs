import globals from 'globals'
import { defineConfig } from 'eslint/config'

export default defineConfig([{
  files: ['**/*.{js,mjs}'],
  ignores: ['dist/**'],
  languageOptions: {
    globals: globals.browser
  },
  rules: {
    camelcase: 'error',
    curly: ['error', 'multi'],
    quotes: ['error', 'single'],
    semi: ['error', 'never'],
    'arrow-parens': ['error', 'as-needed'],
    'comma-dangle': ['error', 'never'],
    'func-style': ['error', 'expression'],
    'prefer-arrow-callback': 'error',
    'prefer-const': 'error'
  }
}])
