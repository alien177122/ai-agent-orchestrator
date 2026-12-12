export class SimpleToolRegistry {
    tools = new Map();
    register(tool) { this.tools.set(tool.name, tool); }
    get(name) { return this.tools.get(name); }
    list() { return [...this.tools.values()]; }
    async execute(name, args, ctx) {
        const t = this.tools.get(name);
        if (!t)
            throw new Error(`Unknown tool: ${name}`);
        return t.handler(args, ctx);
    }
}
