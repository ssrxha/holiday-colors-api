import 'dotenv/config';
import http from 'node:http';
import { router } from './routes/index.js';
import { sendJson } from './utils/http.js';

const server = http.createServer(async (req, res) => {
  try {
    await router(req, res);
  } catch (error) {
    console.error(error);
    sendJson(res, 500, { error: 'Internal server error' }); // não derruba o servidor
  }
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`Server running on http://localhost:${port}`));