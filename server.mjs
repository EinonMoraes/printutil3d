import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const files = new Map([
  ['/', ['public/index.html', 'text/html; charset=utf-8']],
  ['/estilo.css', ['public/estilo.css', 'text/css; charset=utf-8']],
  ['/loja.js', ['public/loja.js', 'text/javascript; charset=utf-8']],
]);

const headers = {
  'Cache-Control': 'no-store',
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

function send(response, status, type, body, head = false) {
  response.writeHead(status, { ...headers, 'Content-Type': type, 'Content-Length': Buffer.byteLength(body) });
  response.end(head ? undefined : body);
}

const plainText = 'text/plain; charset=utf-8';
const server = createServer(async (request, response) => {
  const head = request.method === 'HEAD';
  if (request.headers.host !== `127.0.0.1:${server.address().port}`) {
    return send(response, 403, plainText, 'Origem inválida.', head);
  }
  if (request.method !== 'GET' && !head) {
    response.setHeader('Allow', 'GET, HEAD');
    return send(response, 405, plainText, 'Método indisponível.');
  }
  const path = request.url.split('?')[0];
  try {
    if (path === '/api/catalogo') {
      const catalog = JSON.parse(await readFile(new URL('./catalogo.json', import.meta.url), 'utf8'));
      const products = catalog.filter(product => product.disponivel).map(({ id, nome, categoria, preco, descricao, medidas }) => ({
        id, nome, categoria, preco, descricao, medidas,
      }));
      return send(response, 200, 'application/json; charset=utf-8', JSON.stringify(products), head);
    }
    const asset = path.match(/^\/fotos\/([a-z0-9-]+)\.jpg$/u);
    const entry = files.get(path) ?? (asset && [`public/fotos/${asset[1]}.jpg`, 'image/jpeg']);
    if (entry) return send(response, 200, entry[1], await readFile(new URL(entry[0], import.meta.url)), head);
    return send(response, 404, plainText, 'Página não encontrada.', head);
  } catch (error) {
    if (error.code === 'ENOENT') return send(response, 404, plainText, 'Recurso não encontrado.', head);
    console.error('Falha ao preparar a resposta:', error.code ?? error.name);
    return send(response, 500, plainText, 'Não foi possível carregar este conteúdo.', head);
  }
});

server.listen(Number(process.env.PRINTUTIL_PORT ?? 8080), '127.0.0.1', () => {
  console.log(`PrintUtil3D: http://127.0.0.1:${server.address().port}`);
});
