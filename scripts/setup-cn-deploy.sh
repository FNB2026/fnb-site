#!/bin/bash
# Run once as root on the Caddy host. No private material goes to stdout.
set -euo pipefail
[[ $EUID == 0 ]] || { echo 'Run as root' >&2; exit 1; }
for bin in ssh-keygen flock rsync rrsync; do command -v "$bin" >/dev/null || exit 1; done
test -r /etc/ssh/ssh_host_ed25519_key.pub
user=fnbdeploy
home=/var/lib/fnbdeploy
base=/var/www/fnb-releases
live=/var/www/fnbapp.cn
key=/root/.ssh/fnb-site-deploy
if ! id "$user" >/dev/null 2>&1; then
  useradd --system --user-group --home-dir "$home" --no-create-home --shell /bin/sh "$user"
fi
[[ $(getent passwd "$user" | cut -d: -f6-7) == "$home:/bin/sh" ]]
install -d -m 755 -o root -g root "$home" "$home/.ssh"
mkdir -p /var/www /usr/local/bin
install -d -m 755 -o "$user" -g "$user" "$base"
install -d -m 700 /root/.ssh
if [[ ! -e "$key" && ! -e "$key.pub" ]]; then
  ssh-keygen -q -t ed25519 -N '' -C fnb-site-cn -f "$key"
fi
test -s "$key.pub"
# Retain the original Caddy root as a backup. Repeated setup never swaps a release.
if [[ -L "$live" ]]; then
  [[ $(readlink "$live") == "$base/current" ]]
else
  [[ ! -e "$live.original" && ! -e "$live.next" && ! -L "$live.next" ]]
  if [[ -d "$live" ]]; then
    test -s "$live/index.html"
    ln -s "$live.original" "$base/current"
    ln -s "$base/current" "$live.next"
    mv -T "$live" "$live.original"
    mv -T "$live.next" "$live" || { mv -T "$live.original" "$live"; exit 1; }
  else
    [[ ! -e "$live" ]]
    ln -s "$base/current" "$live"
  fi
fi
cat > /usr/local/bin/fnb-site-receive <<'RECEIVER'
#!/bin/sh
set -eu
export PATH=/usr/bin:/bin
case "${SSH_ORIGINAL_COMMAND:-}" in
  "rsync --server "*' . site/') ;;
  *) exit 64 ;;
esac
cd /var/www/fnb-releases
exec 9>.deploy.lock
flock -w 120 9
stage=$(mktemp -d incoming.XXXXXXXXXX)
trap 'rm -rf -- "$stage"' EXIT
rrsync -wo -munge -no-lock "$PWD/$stage"
test -z "$(find "$stage" ! -type f ! -type d -print -quit)"
for page in index.html privacy/index.html terms/index.html account-deletion/index.html support/index.html brand/mps-beian-badge.png; do
  test -s "$stage/site/$page"
done
chmod -R u=rwX,go=rX "$stage"
previous=$(readlink current || true)
release=release.${stage#incoming.}
ln -s "$release/site" "$stage/link"
mv -T "$stage" "$release"
trap - EXIT
mv -Tf "$release/link" current
# Keep the last good tree for rollback. Never delete the original Caddy root.
for old in release.??????????; do
  [ -d "$old" ] || continue
  [ "$old" = "$release" ] || [ "$old/site" = "$previous" ] || rm -rf -- "$old"
done
RECEIVER
chmod 755 /usr/local/bin/fnb-site-receive
printf 'restrict,command="/usr/local/bin/fnb-site-receive" %s\n' "$(cat "$key.pub")" > "$home/.ssh/authorized_keys"
chmod 644 "$home/.ssh/authorized_keys"
printf '134.175.89.134 %s\n' "$(cut -d' ' -f1-2 /etc/ssh/ssh_host_ed25519_key.pub)" > "$key.known_hosts"
echo 'CN deploy account ready. Transfer the key and known_hosts using the trusted admin connection.'
