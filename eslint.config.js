/** Reglas mínimas de integridad sin falsos positivos por sintaxis JSX. */
export default [{
 files:['**/*.{js,jsx,mjs,cjs}'],
 ignores:['dist/**','coverage/**','node_modules/**','cypress/screenshots/**'],
 languageOptions:{ecmaVersion:'latest',sourceType:'module',parserOptions:{ecmaFeatures:{jsx:true}}},
 rules:{'no-duplicate-imports':'error','no-unreachable':'error','no-redeclare':'error'},
}];
