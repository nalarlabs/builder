// The words of the seller's own screens, in four files per language: base (sign-in, onboarding, errors, buttons), editor, dash (home, products, settings), pub (preview, publish, versions).
// The app loads only the language in use.
import type { Locale } from '@store/schema'
export type Messages = Record<string, string>
const LOAD: Record<Locale, () => Promise<{ default: Messages }[]>> = {
  en: () => Promise.all([import('../messages/app/base.en.json'), import('../messages/app/editor.en.json'), import('../messages/app/dash.en.json'), import('../messages/app/pub.en.json')]) as Promise<{ default: Messages }[]>,
  th: () => Promise.all([import('../messages/app/base.th.json'), import('../messages/app/editor.th.json'), import('../messages/app/dash.th.json'), import('../messages/app/pub.th.json')]) as Promise<{ default: Messages }[]>,
  id: () => Promise.all([import('../messages/app/base.id.json'), import('../messages/app/editor.id.json'), import('../messages/app/dash.id.json'), import('../messages/app/pub.id.json')]) as Promise<{ default: Messages }[]>,
}
export const loadEditorMessages = async (l: Locale): Promise<Messages> => Object.assign({}, ...(await LOAD[l]()).map((m) => m.default))
