/**
 * Each test file gets its own data dir. The JSON stores are files on disk, and files that share a
 * worker would otherwise see each other's records and daily spend counters.
 */
import { randomUUID } from "node:crypto";
import os from "node:os";
import path from "node:path";

process.env.KIT_DATA_DIR = path.join(os.tmpdir(), `kit-test-data-${process.pid}-${process.env.VITEST_POOL_ID ?? "0"}-${randomUUID()}`);
