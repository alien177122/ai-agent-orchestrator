export class SimpleAgentRegistry {
    agents = new Map();
    register(agent) { this.agents.set(agent.name, agent); }
    get(name) { return this.agents.get(name); }
    list() { return [...this.agents.values()]; }
}
