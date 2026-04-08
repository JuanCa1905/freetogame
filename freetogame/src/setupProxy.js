const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'https://www.freetogame.com/api',
      changeOrigin: true,
      pathRewrite: {
        '^/api': '', // Quita /api al hacer la petición
      },
      onProxyReq(proxyReq, req, res) {
         // Opcional: añadir logs
         console.log('Proxying request to:', proxyReq.path);
      }
    })
  );
};
