import { unstable_cache } from "next/cache";
import { notFound } from "next/navigation";
import { renderPage, stores, softGlowBeauty } from "@spike/shared";

// Static + on-demand ISR. Each store's data is fetched through a cache entry tagged `store-<id>`.
export const dynamicParams = true;
export function generateStaticParams() { return Object.keys(stores).map((store) => ({ store })); }

const getStore = (id: string) =>
  unstable_cache(async () => stores[id] ?? null, ["store", id], { tags: [`store-${id}`] })();

export default async function StorePage({ params }: { params: Promise<{ store: string }> }) {
  const { store } = await params;
  const data = await getStore(store);
  if (!data) notFound();
  return (<>{renderPage(data.page, softGlowBeauty, "en")}<p id="rendered-at" style={{ fontSize: 10 }}>rendered-at:{Date.now()}:{store}</p></>);
}
