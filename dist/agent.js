export class Agent {
    name;
    systemPrompt;
    provider;
    toolNames;
    maxSteps;
    memory;
    tools;
    agents;
    constructor(cfg, memory, tools, agents) {
        this.name = cfg.name;
        this.systemPrompt = cfg.systemPrompt;
        this.provider = cfg.provider;
        this.toolNames = cfg.tools ?? [];
        this.maxSteps = cfg.maxSteps ?? 5;
        this.memory = memory;
        this.tools = tools;
        this.agents = agents;
    }
    async run(input, ctx) {
        const memory = ctx?.memory ?? this.memory;
        const tools = ctx?.tools ?? this.tools;
        const agents = ctx?.agents ?? this.agents;
        const agentCtx = { memory, tools, agents };
        const toolDefs = this.toolNames.map(n => tools.get(n)).filter(Boolean).map(t => ({
            type: "function",
            function: { name: t.name, description: t.description, parameters: t.parameters },
        }));
        const messages = [
            { role: "system", content: this.systemPrompt },
            { role: "user", content: input },
        ];
        for (let step = 0; step < this.maxSteps; step++) {
            const res = await this.provider.complete(messages, { tools: toolDefs });
            if (res.toolCalls && res.toolCalls.length > 0) {
                messages.push({ role: "assistant", content: res.content || "" });
                for (const tc of res.toolCalls) {
                    let result;
                    try {
                        result = await tools.execute(tc.name, tc.args, agentCtx);
                    }
                    catch (e) {
                        result = { error: e instanceof Error ? e.message : String(e) };
                    }
                    messages.push({ role: "tool", name: tc.name, content: JSON.stringify(result) });
                }
                continue;
            }
            memory.set(`${this.name}:last`, res.content);
            return res.content;
        }
        return "Max steps reached.";
    }
}
