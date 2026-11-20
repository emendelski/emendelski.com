/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  rules: {
    // kebab-case with BEM modifiers (.decoration--box)
    'selector-class-pattern': [
      '^[a-z][a-z0-9]*(-[a-z0-9]+)*(--[a-z0-9]+(-[a-z0-9]+)*)?$',
      {message: 'Expected class selector to be kebab-case (BEM modifiers allowed)'},
    ],
  },
};
