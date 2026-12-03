import type { Register, ThemeSetArgs } from 'claude-code'

import { problems, theme } from './palette.js'

// Soft rounded cards, like notes tucked into a café journal.
const LOOK: ThemeSetArgs = {
  colors: theme,
  style: {
    Heading: { fontFamily: ['serif'], fontWeight: 'semibold' },
    UserMessage: {
      backgroundColor: 'bg-user-message',
      color: 'text-user-message',
      radius: [20, 20, 6, 20],
      paddingX: 16,
      paddingY: 12,
      shadow: { x: 0, y: 2, blur: 8, color: '#8a625b22' },
    },
    AssistantMessage: {
      backgroundColor: 'bg-assistant-message',
      color: 'text-assistant-message',
      radius: 18,
      paddingX: 18,
      paddingY: 14,
    },
    ToolUse: { backgroundColor: 'surface-1', radius: 12, paddingX: 10 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      const set = await $.theme.set(LOOK)

      if (!set.isDrawn) {
        $.ui.status(set.reason)
      }
    } catch (error) {
      // An older app that can't take the rounded style still gets the colours.
      $.ui.log(String(error))
      await $.theme.set({ colors: theme })
    }

    return next(e)
  })
}
