module.exports = {
  apps: [
    {
      name: "code-leveling-app",
      script: "node_modules/.bin/next",
      args: "start",
      cwd: "/home/vps9peserta2/portfolio-3002/code-leveling",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        GEMINI_API_KEY:"AIzaSyB-havWXnfqJ6BgZzYUxmMzvgnst3AZTpY",
        PORT: 3002,
        HOSTNAME: "0.0.0.0",
      },
    },
  ],
};
