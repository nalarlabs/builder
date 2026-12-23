import { Editor, type Open } from '@/editor/Editor'

export default async function Page({ searchParams }: { searchParams: Promise<Open> }) {
  return <Editor open={await searchParams} />
}
