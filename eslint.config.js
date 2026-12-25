import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import boundaries from 'eslint-plugin-boundaries';

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'contracts', 'docs'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: { ...globals.browser },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      boundaries,
    },
    settings: {
      'import/resolver': {
        typescript: { alwaysTryTypes: true, project: './tsconfig.json' },
      },
      'boundaries/legacy-templates': true, // TODO: remove once {{...}} Handlebars capture templates are the only path used
      'boundaries/elements': [
        { type: 'shared', pattern: 'src/shared', partialMatch: false },
        { type: 'feat', pattern: 'src/feat/*', capture: ['feature'] },
        { type: 'page', pattern: 'src/pages', partialMatch: false },
        { type: 'page-group', pattern: 'src/pages/*', partialMatch: false, capture: ['group'] },
      ],
      'boundaries/files': [
        { pattern: 'src/pages/**/route.tsx', category: 'route' },
        { pattern: '**/*.test.*', category: 'test' },
        { pattern: '**/*.spec.*', category: 'test' },
      ],
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // Arctis frontend boundaries: pages -> feat -> shared, pages -> shared.
      // Matched features must import themselves and shared only; no cross-feature,
      // reverse, or page imports. Routes may import their own group's pages and
      // immediate child route files for registration. The bundled Arctis validator
      // (npm run lint:arch) remains the authoritative check.
      'boundaries/dependencies': [
        2,
        {
          default: 'disallow',
          checkAllOrigins: true,
          checkInternals: true,
          checkUnknownLocals: true,
          policies: [
            // shared imports only shared (internal) and external packages
            {
              from: { element: { type: 'shared' } },
              allow: { to: [{ element: { type: 'shared' } }, { module: { origin: 'external' } }] },
            },
            // features import only their own feature (internal) + shared + external
            {
              from: { element: { type: 'feat' } },
              allow: {
                to: [
                  {
                    element: {
                      type: 'feat',
                      captured: { feature: '{{from.element.captured.feature}}' },
                    },
                  },
                  { element: { type: 'shared' } },
                  { module: { origin: 'external' } },
                ],
              },
            },
            // pages -> feat, shared, external
            {
              from: { element: { types: ['page', 'page-group'] } },
              allow: {
                to: [
                  { element: { type: 'feat' } },
                  { element: { type: 'shared' } },
                  { module: { origin: 'external' } },
                ],
              },
            },
            // route.tsx may import pages in its own group (file category "route" only)
            {
              from: {
                element: { types: ['page', 'page-group'] },
                file: { categories: 'route' },
              },
              allow: {
                to: [
                  { element: { types: ['page', 'page-group'] } },
                  { module: { origin: 'external' } },
                ],
              },
            },
            // Arctis invalid: tests never live under src/
            {
              disallow: { to: { file: { categories: 'test' } } },
            },
          ],
        },
      ],
    },
  },
);
