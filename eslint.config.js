const js = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const reactHooks = require('eslint-plugin-react-hooks');
const typescript = require('typescript-eslint');

module.exports = defineConfig({
  files: ['**/*.{ts,tsx}'],
  extends: [js.configs.recommended, typescript.configs.recommended, reactHooks.configs.flat.recommended],
});
