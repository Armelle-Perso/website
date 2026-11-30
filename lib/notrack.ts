// Owner opt-out: visit any page with ?notrack=1 on your own devices to stop
// counting your visits in Google Analytics and Vercel Analytics
// (?notrack=0 turns counting back on). Stored per browser.
const KEY = 'ab-notrack'

export function isNoTrack(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const param = new URLSearchParams(window.location.search).get('notrack')
    if (param === '1') localStorage.setItem(KEY, '1')
    if (param === '0') localStorage.removeItem(KEY)
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}
