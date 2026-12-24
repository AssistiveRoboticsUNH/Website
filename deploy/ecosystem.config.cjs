// pm2 alternative to the systemd unit, for an account without sudo.
// Copy to DEPLOY_PATH/shared/ecosystem.config.cjs, set the path below, then
//   pm2 start /srv/carl-website/shared/ecosystem.config.cjs && pm2 save
// and set DEPLOY_RESTART_CMD to
//   pm2 startOrRestart /srv/carl-website/shared/ecosystem.config.cjs --update-env
// Run `pm2 startup` once so the site comes back after a reboot.
const root = "/srv/carl-website";

module.exports = {
  apps: [
    {
      name: "carl-website",
      cwd: `${root}/current`,
      script: `${root}/current/server.js`,
      env: { NODE_ENV: "production", PORT: "3002", HOSTNAME: "127.0.0.1" },
      max_restarts: 10,
      restart_delay: 5000,
    },
  ],
};
