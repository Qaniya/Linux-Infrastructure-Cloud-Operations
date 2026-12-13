# Apache Web Server Deployment

This guide documents the Apache2 deployment completed in the Ubuntu lab environment.

## Install Apache

```bash
sudo apt update
sudo apt install apache2 -y
```

Check the package and service state:

```bash
apache2 -v
systemctl status apache2
sudo systemctl enable --now apache2
```

## Configure the Web Root

Deploy the portfolio application to the Apache document root:

```bash
cd /path/to/Linux-Infrastructure-Cloud-Operations
sudo mkdir -p /var/www/html
sudo cp -r application/. /var/www/html/
sudo chown -R www-data:www-data /var/www/html
sudo find /var/www/html -type d -exec chmod 755 {} \;
sudo find /var/www/html -type f -exec chmod 644 {} \;
```

The default virtual host configuration is located at:

```text
/etc/apache2/sites-available/000-default.conf
/var/www/html
```

Inspect the active configuration and virtual hosts:

```bash
apache2ctl configtest
sudo apache2ctl -S
sudo systemctl restart apache2
```

## Verify the Deployment

Check that Apache is listening and responding:

```bash
systemctl is-active apache2
sudo ss -tulpn | grep apache2
curl -I http://localhost
curl -v http://localhost
```

If the host has a firewall enabled, allow HTTP traffic:

```bash
sudo ufw allow 'Apache'
sudo ufw status
```

## Troubleshooting

```bash
sudo systemctl status apache2 --no-pager
sudo journalctl -u apache2 -n 50 --no-pager
sudo tail -n 50 /var/log/apache2/error.log
```

If configuration validation fails, confirm the virtual host settings and document root:

```bash
sudo nano /etc/apache2/sites-available/000-default.conf
```

## Implementation Evidence

- [Apache service status](../screenshots/Apache%20Web%20Server%20Deployment/15-apache-web-server-status.PNG)
- [Apache configuration validation](../screenshots/Apache%20Web%20Server%20Deployment/16-apache-configuration-validation.PNG)
- [HTTP response](../screenshots/Apache%20Web%20Server%20Deployment/17-apache-http-response.PNG)
- [Live website deployment](../screenshots/Apache%20Web%20Server%20Deployment/18-live-website-deployment.PNG)

## Related Guides

- [Linux Administration Commands](linux-commands.md)
- [Networking and Connectivity](networking.md)
- [SSH Remote Administration](ssh-configuration.md)