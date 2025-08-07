import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

import { App, asset, cors, error, isNan } from 'bnjsx';
import { json } from 'bnjsx';
import { Router } from 'bnjsx';

const app = new App();
const router = new Router();

app.use(asset);
app.use(json);
app.use(error);
app.use(cors);

router.get('/api/:whoami', async (req, res) => {
  return res.json({
    ipaddress: req.ip,
    language: req.getHeader('Accept-Language'),
    software: req.getHeader('User-Agent'),
  });
});

app.namespace('/', router);
app.start();
