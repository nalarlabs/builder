import { revalidateTag } from "next/cache";
export async function POST(req: Request) {
  const store = new URL(req.url).searchParams.get("store");
  if (!store) return Response.json({ error: "store required" }, { status: 400 });
  revalidateTag(`store-${store}`);
  return Response.json({ revalidated: `store-${store}` });
}
