import { parseRoot } from "codehike/blocks";
import { Schema } from "./schema";
// import HelloWorld from "./mdx/HelloWorld.mdx";

// Register new posts here: import the .mdx file and add a parseRoot call.
export function getPosts() {
  return [];
  // return [parseRoot(HelloWorld, Schema)];
}

export type Post = ReturnType<typeof getPosts>[number];
