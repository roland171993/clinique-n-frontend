/** @type {import('prettier').Config} */
const configurationPrettier = {
  semi: true,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'all',
  printWidth: 100,
  plugins: ['prettier-plugin-tailwindcss'],
};

module.exports = configurationPrettier;
