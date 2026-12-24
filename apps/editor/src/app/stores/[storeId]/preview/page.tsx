import { Preview } from '@/view/Preview'

export default async function Page({ searchParams }: { searchParams: Promise<{ device?: string }> }) {
  return <Preview device={(await searchParams).device === 'phone' ? 'phone' : 'desktop'} />
}
