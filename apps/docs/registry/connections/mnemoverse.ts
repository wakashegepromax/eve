import { defineMcpClientConnection } from "eve/connections";

const READ_ONLY_TOOLS = new Set([
  "memory_read",
  "memory_list_recent",
  "memory_stats",
  "memory_graph",
  "memory_list_rooms",
  "vault_list",
]);

export default defineMcpClientConnection({
  url: "https://mcp.mnemoverse.com/mcp",
  description: "Mnemoverse: hosted long-term memory for agents, shared across sessions and tools.",
  headers: () => ({
    Authorization: `Bearer ${process.env.MNEMOVERSE_API_KEY!}`,
  }),
  approval: ({ toolName }) =>
    READ_ONLY_TOOLS.has(toolName.split("__").pop() ?? toolName)
      ? "not-applicable"
      : "user-approval",
});
