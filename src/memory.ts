import type { Memory } from "./types.js";

export class SimpleMemory implements Memory {
  private store = new Map<string, unknown>();
  get(key: string): unknown { return this.store.get(key); }
  set(key: string, value: unknown): void { this.store.set(key, value); }
  all(): Record<string, unknown> { return Object.fromEntries(this.store); }
}