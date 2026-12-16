#!/usr/bin/env node
// Starts the MyUI MCP server on stdio. An AI tool starts this itself: npx -y @rbbds/mcp
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createServer } from './server.js';

await createServer().connect(new StdioServerTransport());
