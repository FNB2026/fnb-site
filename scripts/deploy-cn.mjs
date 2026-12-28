import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export function deploy(env, run = execFileSync) {
  const required = ['CN_DEPLOY_HOST', 'CN_DEPLOY_USER', 'CN_DEPLOY_PATH', 'CN_DEPLOY_SSH_KEY', 'CN_DEPLOY_KNOWN_HOSTS'];
  const missing = required.filter(key => !env[key]?.trim());
  if (missing.length) {
    console.log('::notice::Skipping CN deploy. Missing Secrets: ' + missing.join(', '));
    return;
  }
  const { CN_DEPLOY_HOST: host, CN_DEPLOY_USER: user, CN_DEPLOY_PATH: target } = env;
  if (!/^[a-z0-9][a-z0-9.-]*$/i.test(host) || !/^[a-z_][a-z0-9_-]*$/.test(user) || target !== 'site/') {
    throw new Error('Invalid CN host, user or restricted path (expected site/)');
  }
  const dir = mkdtempSync(join(tmpdir(), 'fnb-cn-'));
  try {
    const key = join(dir, 'identity');
    const known = join(dir, 'known_hosts');
    writeFileSync(key, env.CN_DEPLOY_SSH_KEY.trim() + '\n', { mode: 0o600 });
    writeFileSync(known, env.CN_DEPLOY_KNOWN_HOSTS.trim() + '\n', { mode: 0o600 });
    const ssh = `ssh -F /dev/null -i "${key}" -o UserKnownHostsFile="${known}"` +
      ' -o BatchMode=yes -o StrictHostKeyChecking=yes -o IdentitiesOnly=yes -o ConnectTimeout=20';
    run('rsync', ['-r', '--delete', '--timeout=120', '-e', ssh, 'dist/', `${user}@${host}:${target}`], {
      stdio: 'inherit', env: { PATH: env.PATH, HOME: env.HOME },
    });
    console.log('CN site published');
    if (env.GITHUB_OUTPUT) appendFileSync(env.GITHUB_OUTPUT, 'published=true\n');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) deploy(process.env);
