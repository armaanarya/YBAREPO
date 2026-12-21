import type { SVGProps } from 'react'
import { barPath, barTransform, FIGURES } from '@/lib/bars'

export function Mark(props: SVGProps<SVGSVGElement>) {
  return <svg width="34" height="34" viewBox="55 35 1090 1125" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    {FIGURES.mark.map((bar, i) => <path key={i} d={barPath(bar.len, bar.th)} transform={barTransform(bar.x, bar.y, bar.rot)} />)}
  </svg>
}
