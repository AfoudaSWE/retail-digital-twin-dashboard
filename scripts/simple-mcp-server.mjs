import http from 'node:http';

const HOST = '127.0.0.1';
const PORT = Number(process.env.MCP_TEST_PORT ?? 7331);
const ALLOWED_ORIGINS = new Set([
  'http://localhost:4200',
  'http://127.0.0.1:4200',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]);

const tools = [
  {
    name: 'echo',
    description: 'Returns the supplied text for connection testing.',
    inputSchema: { type: 'object', properties: { text: { type: 'string' } }, required: ['text'], additionalProperties: false },
  },
  {
    name: 'store_status',
    description: 'Returns a deterministic demo status for a retail store.',
    inputSchema: { type: 'object', properties: { storeId: { type: 'string' } }, required: ['storeId'], additionalProperties: false },
    annotations: { readOnlyHint: true },
  },
];

function corsHeaders(origin) {
  const allowed = ALLOWED_ORIGINS.has(origin) ? origin : 'http://127.0.0.1:4200';
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id',
    'Access-Control-Expose-Headers': 'Mcp-Session-Id',
    Vary: 'Origin',
  };
}

function send(response, status, body, origin) {
  response.writeHead(status, { ...corsHeaders(origin), 'Content-Type': 'application/json' });
  response.end(body == null ? '' : JSON.stringify(body));
}

function rpcResult(id, result) {
  return { jsonrpc: '2.0', id, result };
}

function handleRpc(message) {
  if (message.method === 'initialize') return rpcResult(message.id, {
    protocolVersion: '2025-06-18',
    capabilities: { tools: { listChanged: false } },
    serverInfo: { name: 'RetailTwin Test MCP', version: '1.0.0' },
  });
  if (message.method === 'notifications/initialized') return null;
  if (message.method === 'tools/list') return rpcResult(message.id, { tools });
  if (message.method === 'tools/call') {
    const { name, arguments: args = {} } = message.params ?? {};
    if (name === 'echo') return rpcResult(message.id, { content: [{ type: 'text', text: String(args.text ?? '') }] });
    if (name === 'store_status') return rpcResult(message.id, {
      content: [{ type: 'text', text: JSON.stringify({ storeId: args.storeId, status: 'open', source: 'local-test-server' }) }],
      structuredContent: { storeId: args.storeId, status: 'open', source: 'local-test-server' },
    });
    return { jsonrpc: '2.0', id: message.id, error: { code: -32602, message: `Unknown tool: ${name}` } };
  }
  return { jsonrpc: '2.0', id: message.id ?? null, error: { code: -32601, message: `Method not found: ${message.method}` } };
}

const server = http.createServer((request, response) => {
  const origin = request.headers.origin ?? '';
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    send(response, 403, { error: 'Origin not allowed' }, origin);
    return;
  }
  if (request.method === 'OPTIONS') {
    response.writeHead(204, corsHeaders(origin));
    response.end();
    return;
  }
  if (request.url !== '/mcp') {
    send(response, 404, { error: 'Use POST /mcp' }, origin);
    return;
  }
  if (request.method === 'GET') {
    send(response, 405, { error: 'This stateless test server does not open an SSE stream.' }, origin);
    return;
  }
  if (request.method !== 'POST') {
    send(response, 405, { error: 'Method not allowed' }, origin);
    return;
  }
  let raw = '';
  request.setEncoding('utf8');
  request.on('data', chunk => {
    raw += chunk;
    if (raw.length > 1_000_000) request.destroy();
  });
  request.on('end', () => {
    try {
      const message = JSON.parse(raw);
      const result = handleRpc(message);
      if (result == null) send(response, 202, null, origin);
      else send(response, 200, result, origin);
    } catch (error) {
      send(response, 400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: error.message } }, origin);
    }
  });
});

server.listen(PORT, HOST, () => {
  process.stdout.write(`RetailTwin test MCP listening at http://${HOST}:${PORT}/mcp\n`);
  process.stdout.write('Tools: echo, store_status\n');
});
