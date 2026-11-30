'use client'

import { Analytics } from '@vercel/analytics/next'
import { isNoTrack } from '@/lib/notrack'

export default function SiteAnalytics() {
  return <Analytics beforeSend={(event) => (isNoTrack() ? null : event)} />
}
