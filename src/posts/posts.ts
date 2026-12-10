import { parseRoot } from "codehike/blocks";
import { Schema } from "./schema";
import RustTokioVsStdMutex from "./mdx/RustTokioVsStdMutex.mdx";

// Register new posts here: import the .mdx file and add a parseRoot call.
export function getPosts() {
  return [
    parseRoot(RustTokioVsStdMutex, Schema),
  ];
}

export type Post = ReturnType<typeof getPosts>[number];
