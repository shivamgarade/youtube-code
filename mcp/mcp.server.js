import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";

// create an mcp server instance
const server = new McpServer({
  name: "demo-server",
  version: "1.0.0",
});

// tool creating for adding two number
server.registerTool(
  "addTwoNumbers",
  {
    title: "Add two numbers",
    description: "Add two numbers and return the result",
    inputSchema: z.object({ 
        a: z.number().describe("The first number"), 
        b: z.number().describe("The second number") 
    }),
  },
  async ({ a, b }) => {
    return {
      content: [
        {
          type: "text",
          text: String(a + b),
        },
      ],
    };
  },
);


// start reciving messages on stdin and sending messages on stdout
const transport = new StdioServerTransport()
await server.connect(transport)