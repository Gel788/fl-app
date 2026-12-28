export const INTRO_KEY = 'gadev-intro'
export const INTRO_EVENT = 'gadev:intro-done'

export function markIntroDone() {
  document.documentElement.dataset.intro = 'done'
  window.dispatchEvent(new Event(INTRO_EVENT))
}

export function introIsDone() {
  return document.documentElement.dataset.intro === 'done'
}
