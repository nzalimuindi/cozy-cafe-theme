// The Cozy Café palette, kept apart so it can be checked on its own.
import { makeColors } from './make-colors.js'

export const PALETTE = {
  cream: '#fbf3e3',
  cocoa: '#2a1f1d',
  brown: '#4a2f2b',
  creamText: '#f6e6df',
  roseBrown: '#8a625b',
  rose: '#e0607e',
  blush: '#f9cfd6',
  peach: '#fcd9bf',
  terracotta: '#d98b6f',
  butter: '#fbeaa9',
}

const made = makeColors({
  label: 'Cozy Café',
  id: 'cozy-cafe',
  roles: {
    accent: PALETTE.rose,
    danger: '#c2493a', // a warm brick red
    success: '#6b8a3a', // olive, like a sprig of basil
    warning: '#c98a1f', // honey amber
    pro: '#a2507a', // plum, in place of a cool purple
  },
  light: {
    gray: {
      anchors: {
        'surface-0': PALETTE.cream, // the page
        'surface-1': '#fdf7ec', // cards
        'surface-2': '#fffaf3', // panels
        'surface-3': '#fffaf3', // menus
        'text-primary': PALETTE.brown,
        'text-secondary': '#6f4a44',
        'text-muted': PALETTE.roseBrown,
      },
    },
    git: { added: '#5f7f30', removed: '#a83c2f', modified: '#966410', merged: '#a2507a', closed: '#a8503d', conflicting: '#c2493a', draft: PALETTE.roseBrown },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': PALETTE.cocoa, // lamp-lit cocoa
        'surface-1': '#312522',
        'surface-2': '#382a27',
        'surface-3': '#3a2c28',
        'text-primary': PALETTE.creamText,
        'text-secondary': '#e2c7bd',
        'text-muted': '#c4a198',
      },
    },
    git: { added: '#a3bd6a', removed: PALETTE.terracotta, modified: '#e8c46a', merged: '#d98fb4', closed: PALETTE.terracotta, conflicting: '#e8826c', draft: '#c4a198' },
  },
})

// Message bubbles: blush for you, a soft peach page for Claude.
made.theme.inputs.light = {
  ...made.theme.inputs.light,
  'bg-user-message': PALETTE.blush,
  'text-user-message': PALETTE.brown,
  'bg-assistant-message': '#fdeadb', // peach, softened for long reading
  'text-assistant-message': PALETTE.brown,
}
made.theme.inputs.dark = {
  ...made.theme.inputs.dark,
  'bg-user-message': '#4d2f33', // blush after dark
  'text-user-message': PALETTE.creamText,
  'bg-assistant-message': '#352825', // warm cocoa card
  'text-assistant-message': PALETTE.creamText,
}

export const theme = made.theme
export const problems = made.problems
