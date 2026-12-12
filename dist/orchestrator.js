export class Orchestrator {
    agents;
    constructor(agents) {
        this.agents = agents;
    }
    async runSequential(input) {
        const results = [];
        let current = input;
        for (const agent of this.agents) {
            const r = await agent.run(current);
            results.push(r);
            current = r;
        }
        return results;
    }
    async runParallel(input) {
        return Promise.all(this.agents.map(a => a.run(input)));
    }
    async runPipeline(input, order, registry) {
        const results = [];
        let current = input;
        for (const name of order) {
            const agent = registry.get(name);
            if (!agent)
                throw new Error(`Unknown agent: ${name}`);
            const r = await agent.run(current);
            results.push(r);
            current = r;
        }
        return results;
    }
}
