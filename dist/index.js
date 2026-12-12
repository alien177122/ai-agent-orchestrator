import { SimpleMemory } from "./memory.js";
import { SimpleToolRegistry } from "./tool-registry.js";
import { SimpleAgentRegistry } from "./agent-registry.js";
import { Agent } from "./agent.js";
import { Orchestrator } from "./orchestrator.js";
import { OpenAIProvider } from "./providers.js";
export { Agent, Orchestrator, SimpleMemory, SimpleToolRegistry, SimpleAgentRegistry, OpenAIProvider };
// Demo
async function main() {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
        console.error("OPENAI_API_KEY required");
        process.exit(1);
    }
    const tools = new SimpleToolRegistry();
    tools.register({ name: "search", description: "Search the web", parameters: { type: "object", properties: { query: { type: "string" } }, required: ["query"] }, handler: async (args) => ({ results: [`Result for ${args.query}`] }) });
    const agents = new SimpleAgentRegistry();
    const provider = new OpenAIProvider(apiKey);
    const researcher = new Agent({ name: "researcher", systemPrompt: "You are a researcher. Use the search tool when needed. Be concise.", provider, tools: ["search"] }, new SimpleMemory(), tools, agents);
    const writer = new Agent({ name: "writer", systemPrompt: "You are a writer. Turn research into a short paragraph.", provider }, new SimpleMemory(), tools, agents);
    agents.register(researcher);
    agents.register(writer);
    const orch = new Orchestrator([researcher, writer]);
    const results = await orch.runSequential("What are the benefits of TypeScript?");
    console.log("Researcher:", results[0]);
    console.log("Writer:", results[1]);
}
if (process.argv[1]?.endsWith("index.js") || process.argv[1]?.endsWith("index.ts")) {
    main().catch(e => { console.error(e); process.exit(1); });
}
