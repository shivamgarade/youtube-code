import { config } from "dotenv";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { GoogleGenAI } from "@google/genai";

config();

const ai = new GoogleGenAI({});

const tools = [];

const transport = new StdioClientTransport({
  command: "node",
  args: ["./mcp.server.js"],
});

const client = new Client({
  name: "example-client",
  version: "1.0.0",
});

await client.connect(transport);

const response = await client.listTools();

console.log(response)

response.tools.forEach((tool) => {
  tools.push({
    type: "function",
    name: tool.name,
    description: tool.description,
    parameters: {
      type: "object",
      properties: tool.inputSchema.properties,
      required: tool.inputSchema.required || [],
    },
  });
})

const aiResponse = await ai.interactions.create({
  model: "gemini-3.5-flash-lite",
  input: "add 2 and 3",
  tools
});

console.log(aiResponse)

const functionCalls = aiResponse.steps.filter(
  (step) => step.type === "function_call",
);

for (const call of functionCalls) {
  const toolResponse = await client.callTool({
    name: call.name,
    arguments: call.arguments,
  });
  console.log("Tool Response", toolResponse);
}

await client.close();
// console.log("functionCalls:", aiResponse.functionCalls); - wrong
// console.log("steps:", JSON.stringify(aiResponse.steps, null, 2)); - right way
