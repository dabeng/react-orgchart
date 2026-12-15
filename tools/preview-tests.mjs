import { preview } from 'vite';

const server = await preview({ base: '/react-orgchart/', preview: { host: '127.0.0.1', port: 0 } });
console.log(`Test preview: http://127.0.0.1:${server.httpServer.address().port}/react-orgchart/`);
