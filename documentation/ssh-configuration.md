# SSH Remote Administration

This guide documents SSH installation, secure remote access, and basic firewall configuration for the Ubuntu lab.

## Install and Start SSH

```bash
sudo apt update
sudo apt install openssh-server -y
sudo systemctl enable --now ssh
systemctl status ssh
sudo ss -tulpn | grep ssh
```

Confirm that the SSH service is listening on port 22:

```bash
sudo ufw allow OpenSSH
sudo ufw status
```

## Connect to the Server

From the SSH client:

```bash
ssh username@<server-ip>
```

The first connection prompts the client to verify and store the server host key.

For a non-default SSH port:

```bash
ssh -p <port> username@<server-ip>
```

## Generate an SSH Key

On the client, generate an Ed25519 key pair:

```bash
ssh-keygen -t ed25519 -C "lab-ssh-key"
```

Copy the public key to the server:

```bash
ssh-copy-id username@<server-ip>
```

Test key-based login:

```bash
ssh username@<server-ip>
```

## SSH Server Configuration

Review the server configuration without exposing private key material:

```bash
sudo sshd -t
sudo nano /etc/ssh/sshd_config
sudo systemctl restart ssh
```

Recommended security settings can include:

```text
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
Port 22
```

Do not disable password authentication until key-based access has been tested successfully.

## Firewall Configuration

```bash
sudo ufw status
sudo ufw allow OpenSSH
sudo ufw enable
sudo ufw status verbose
```

Remove a firewall rule only after confirming the required access is no longer needed:

```bash
sudo ufw delete allow OpenSSH
```

## Troubleshooting

Check SSH service logs and configuration:

```bash
sudo journalctl -u ssh -n 50 --no-pager
sudo sshd -t
```

If key authentication fails:

```bash
ls -l ~/.ssh
ls -l ~/.ssh/authorized_keys
ssh -vvv username@<server-ip>
```

## Implementation Evidence

- [SSH service status](../screenshots/SSH%20&%20Security/12-ssh-service-status.PNG)
- [SSH remote connection](../screenshots/SSH%20&%20Security/13-ssh-remote-connection.PNG)
- [UFW firewall rules](../screenshots/SSH%20&%20Security/14-ufw-firewall-rules.PNG)

## Related Guides

- [Linux Administration Commands](linux-commands.md)
- [Networking and Connectivity](networking.md)
- [Apache Web Server Deployment](apache-deployment.md)