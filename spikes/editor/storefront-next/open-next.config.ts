import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import kvNextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/kv-next-tag-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";
// Local simulation: R2 (page cache) + KV (tag revalidation times) run in miniflare, no Cloudflare account needed.
export default defineCloudflareConfig({ incrementalCache: r2IncrementalCache, tagCache: kvNextTagCache, queue: memoryQueue });
