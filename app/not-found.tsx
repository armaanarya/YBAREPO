import type { Metadata } from 'next'
import { Button, Go } from '@/components/yba/Button'
import { PageHeader } from '@/components/yba/PageHeader'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return <PageHeader figure="broken" title="This link is broken." lede="The page you wanted is not here. It may have moved, or the address may have a typo.">
    <Button href="/">Go home</Button>
    <Go href="/curriculum/lessons">Watch a lesson</Go>
  </PageHeader>
}
