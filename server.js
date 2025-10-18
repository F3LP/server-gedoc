// server.js
import { create, router as _router, defaults, rewriter } from 'json-server/lib/server/index.js';

const server = create();
const router = _router('db.json');
const middlewares = defaults();

server.use(middlewares);

// rota customizada
server.use(
  rewriter({
    '/cadastro/consultar/unidades-disponiveis': '/unidades-disponiveis'
  })
);

server.use(router);

server.listen(3000, () => {
  console.log('🚀 JSON Server rodando em http://localhost:3000');
});
