import express from 'express';

export default (router: express.Router) => {
  router.get('/test', (_req, res) => {
    res.json({ status: 'ok', message: 'API is running' });
  });
};
