export class SimpleMemory {
    store = new Map();
    get(key) { return this.store.get(key); }
    set(key, value) { this.store.set(key, value); }
    all() { return Object.fromEntries(this.store); }
}
