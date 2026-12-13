# Linux Administration Commands

This guide summarizes the Linux administration commands used in the project lab.

## System Information

```bash
whoami
hostname
uname -a
lsb_release -a
```

Useful system and environment checks:

```bash
id
uptime
hostname -I
```

## Files and Directories

```bash
pwd
ls -lah
mkdir -p /tmp/example
touch /tmp/example/readme.txt
cp /tmp/example/readme.txt /tmp/example/readme-copy.txt
mv /tmp/example/readme-copy.txt /tmp/example/readme-final.txt
rm /tmp/example/readme-final.txt
```

Use `rm -rf` only when removing a directory and its contents is intentional.

## Users and Groups

```bash
id alice
id bob
id viewer
getent passwd
getent group
```

Example account and group management:

```bash
sudo useradd -m alice
sudo groupadd admins
sudo usermod -aG admins alice
```

## Permissions and Ownership

```bash
ls -l
chmod 755 script.sh
chown alice:admins script.sh
getfacl script.sh
```

For a directory shared by a group:

```bash
sudo mkdir -p /srv/shared
sudo chgrp admins /srv/shared
sudo chmod 2775 /srv/shared
```

## Processes and Resources

```bash
ps aux
ps aux | grep ssh
pgrep -a sshd
top
free -h
df -h
```

To stop a specific process, use its PID rather than a process name:

```bash
kill <PID>
```

## Services with systemd

```bash
systemctl status ssh
systemctl status apache2
sudo systemctl enable --now apache2
sudo systemctl restart apache2
systemctl is-active apache2
journalctl -u apache2 -n 50 --no-pager
```

## Disk and Storage

```bash
lsblk
mount
sudo df -hT
sudo fdisk -l
```

Run storage commands with caution because formatting and partitioning can destroy data.

## Command-Line Help

```bash
man ls
ls --help
apropos ssh
which ssh
```

## Related Guides

- [Networking and Connectivity](networking.md)
- [SSH Remote Administration](ssh-configuration.md)
- [Apache Web Server Deployment](apache-deployment.md)

## Implementation Evidence

- [Ubuntu system information](../screenshots/Linux%20Administration/01-ubuntu-system-information.png)
- [Linux files and directories](../screenshots/Linux%20Administration/02-linux-files-directories.PNG)
- [Users and groups](../screenshots/Linux%20Administration/03-users-and-groups.PNG)
- [File permissions and ACL](../screenshots/Linux%20Administration/04-file-permissions-acl.PNG)
- [Process management](../screenshots/Linux%20Administration/05-process-management.PNG)
- [Systemd service management](../screenshots/Linux%20Administration/06-systemd-service-management.PNG)

