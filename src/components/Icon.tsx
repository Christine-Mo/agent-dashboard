export type IconName = 'grid' | 'check' | 'activity' | 'search' | 'arrow' | 'sun' | 'moon' | 'close' | 'clock' | 'play' | 'reset' | 'spark'
const paths: Record<IconName, string> = {
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  check: 'm5 12 4 4L19 6', activity: 'M3 12h4l3-8 4 16 3-8h4',
  search: 'M21 21l-5-5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  arrow: 'M5 12h14 m-6-6 6 6-6 6', sun: 'M12 3V1 M12 23v-2 M3 12H1 M23 12h-2 M5.6 5.6 1.4 1.4 M17 17l1.4 1.4 M5.6 18.4 1.4-1.4 M17 7l1.4-1.4 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  moon: 'M21 13a9 9 0 0 1-10-10A9 9 0 1 0 21 13', close: 'm6 6 12 12 M6 18 18 6',
  clock: 'M12 7v5l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0', play: 'm9 5 11 7-11 7z',
  reset: 'M3 10a9 9 0 1 1 1 8 M3 3v7h7', spark: 'm12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',
}
export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}
