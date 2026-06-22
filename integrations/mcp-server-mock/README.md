# AgentHR MCP Server Mock (V0.4)

This directory contains the tool definitions for the AgentHR MCP (Model Context Protocol) server mock. The MCP server exposes five tools (`search_agents`, `get_agent`, `call_agent`, `get_run_status`, `get_usage`) that let any MCP-compatible host — including Claude Code, Cursor, and other AI IDEs — discover and interact with agents on the AgentHR marketplace. In V0.4, all tool calls return mock or DB-derived data; no real LLM execution occurs. See `tools.json` for the full schema definitions.
