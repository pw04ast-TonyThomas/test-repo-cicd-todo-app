// Configuration PM2 du staging.
// Le port 3001 correspond à la cible du proxy nginx du staging sur la VM.
module.exports = {
  apps: [
    {
      name: 'hello-staging',
      script: './server.js',
      cwd: __dirname,
      env: {
        NODE_ENV: 'staging',
        PORT: 3001,
      },
    },
  ],
};
