import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { deploy } from '../deploy-cn.mjs';

const env = { CN_DEPLOY_HOST: 'example.org', CN_DEPLOY_USER: 'test', CN_DEPLOY_PATH: 'site/',
  CN_DEPLOY_SSH_KEY: 'fixture', CN_DEPLOY_KNOWN_HOSTS: 'fixture' };

test('missing any Secret skips rsync, including missing host pin', () => {
  for (const key of Object.keys(env)) deploy({ ...env, [key]: '' }, assert.fail);
});

test('reject arbitrary destinations and command options', () => {
  for (const patch of [{ CN_DEPLOY_HOST: '-e' }, { CN_DEPLOY_USER: 'name@host' }, { CN_DEPLOY_PATH: '/' }]) {
    assert.throws(() => deploy({ ...env, ...patch }, assert.fail), /Invalid/);
  }
});

test('strict SSH, private file modes, no inherited credentials and cleanup on transfer failure', () => {
  let path;
  assert.throws(() => deploy(env, (bin, args, options) => {
    assert.equal(bin, 'rsync');
    assert.ok(args.includes('--delete'));
    assert.deepEqual(args.slice(-2), ['dist/', 'test@example.org:site/']);
    const ssh = args[args.indexOf('-e') + 1];
    assert.match(ssh, /StrictHostKeyChecking=yes/);
    path = ssh.match(/-i "([^"]+)"/)[1];
    assert.equal(statSync(path).mode & 0o777, 0o600);
    assert.equal(options.env.CN_DEPLOY_SSH_KEY, undefined);
    throw new Error('simulated failure');
  }), /simulated failure/);
  assert.equal(existsSync(path), false);
});
