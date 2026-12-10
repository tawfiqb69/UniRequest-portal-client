import { MongoClient } from "mongodb";
import { DB_NAME } from "./constants";

const uri = process.env.DB_URI;
if (!uri) throw new Error("Missing DB_URI");

// One shared place to keep the client between calls
const g = globalThis;

// Create the client once. maxIdleTimeMS closes idle connections early,
// so a stale connection is not reused after a quiet period.
export function getClient() {
  if (!g.__uniMongoClient) {
    g.__uniMongoClient = new MongoClient(uri, {
      maxPoolSize: 5,
      maxIdleTimeMS: 10000,
    });
  }
  return g.__uniMongoClient;
}

// Throw away the current client so the next call creates a fresh one
export function resetMongoClient() {
  const old = g.__uniMongoClient;
  g.__uniMongoClient = null;
  if (old) old.close().catch(() => {});
}

// Better Auth keeps this object forever. The proxy looks up the CURRENT
// client on every use, so it never points at a dead connection.
export const db = new Proxy(
  {},
  {
    get(_target, prop) {
      const real = getClient().db(DB_NAME);
      const value = real[prop];
      return typeof value === "function" ? value.bind(real) : value;
    },
  }
);

// True when an error means "the Mongo connection is dead"
export const isMongoClosed = (err) => {
  const text = `${err?.message || ""} ${err?.name || ""} ${err?.cause?.name || ""} ${err?.cause?.message || ""} ${err?.body?.code || ""}`;
  return (
    text.includes("Topology is closed") ||
    text.includes("MongoTopologyClosedError") ||
    text.includes("FAILED_TO_GET_SESSION")
  );
};