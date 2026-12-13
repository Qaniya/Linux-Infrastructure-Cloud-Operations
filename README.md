# Linux Infrastructure & Cloud Operations

[![Ubuntu](https://img.shields.io/badge/Ubuntu-Linux-E95420?logo=ubuntu&logoColor=white)](https://ubuntu.com/)
[![Apache](https://img.shields.io/badge/Apache-2-D22128?logo=apache&logoColor=white)](https://httpd.apache.org/)
[![SSH](https://img.shields.io/badge/OpenSSH-Secure_Access-4D4D4D?logo=openssh&logoColor=white)](https://www.openssh.com/)
[![VirtualBox](https://img.shields.io/badge/VirtualBox-Virtualization-183A61?logo=virtualbox&logoColor=white)](https://www.virtualbox.org/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?logo=github&logoColor=white)](https://github.com/Qaniya/Linux-Infrastructure-Cloud-Operations)

A practical infrastructure portfolio demonstrating Linux administration, networking, SSH security, service management, firewall configuration, and Apache web server deployment in a virtualized Ubuntu environment.

---

## Project Overview

This project documents the setup, configuration, verification, and troubleshooting of a complete Linux lab environment. It combines hands-on command-line operations with organized technical documentation and screenshot-based evidence.

**Repository:** https://github.com/Qaniya/Linux-Infrastructure-Cloud-Operations

## Core Competencies

| Area | Skills Demonstrated |
|---|---|
| Linux Administration | System inspection, filesystem management, users and groups, permissions, ACLs |
| Resource Management | Process monitoring, disk usage analysis, service management with systemd |
| Networking | Interface configuration, routing, DNS resolution, connectivity and port diagnostics |
| Security | SSH key authentication, firewall rules, OpenSSH configuration, least-access principles |
| Web Operations | Apache2 installation, virtual host configuration, document root deployment |
| Automation | Bash scripting and repeatable application startup configuration |
| Documentation | Technical guides, command references, troubleshooting workflows, implementation evidence |

## Lab Architecture

```text
Windows 11 Host
       |
       | Oracle VirtualBox
       v
Ubuntu Linux Guest
       |
       +-- systemd
       |    +-- SSH Service
       |    +-- Apache2 Web Server
       |
       +-- UFW Firewall
       |
       +-- Network Configuration
            +-- IP Address and Routing
            +-- DNS Resolution
            +-- Listening Ports
```

## Lab Environment

| Component | Configuration |
|---|---|
| Host Operating System | Windows 11 |
| Virtualization Platform | Oracle VirtualBox |
| Guest Operating System | Ubuntu Linux |
| Remote Administration | OpenSSH |
| Firewall | UFW |
| Web Server | Apache2 |
| Service Manager | systemd |
| Application Technologies | HTML, CSS, JavaScript |
| Version Control | Git and GitHub |

## Implementation Summary

### Linux Administration
- Inspected system identity, hostname, architecture, OS release, and uptime.
- Created and managed directories, files, users, groups, ownership, and permissions.
- Applied standard Unix permissions and Access Control Lists.
- Monitored processes, system resources, disks, and active services.
- Used systemd to inspect, enable, restart, and troubleshoot services.

### Networking and Connectivity
- Verified network interfaces and assigned IP addresses.
- Reviewed routing tables and default gateway information.
- Tested DNS resolution using system and network utilities.
- Diagnosed connectivity with ICMP, TCP, and HTTP checks.
- Identified listening services and open ports.

### SSH and Security
- Installed and enabled the OpenSSH server.
- Established remote terminal access to the Ubuntu guest.
- Generated and deployed Ed25519 SSH keys.
- Reviewed SSH daemon configuration and secure authentication options.
- Configured UFW rules for SSH and HTTP access.

### Apache Web Server Deployment
- Installed and enabled Apache2.
- Deployed the portfolio application to the web document root.
- Validated Apache configuration and virtual host setup.
- Verified service status, listening ports, HTTP responses, and live content.

## Evidence of Work

The screenshots in this repository are organized by implementation area and provide command output or configuration results for each stage of the lab.

| Category | Evidence |
|---|---:|
| Linux Administration | [01-06](screenshots/Linux%20Administration/) |
| Networking and Connectivity | [07-11](screenshots/Networking%20&%20Connectivity/) |
| SSH and Security | [12-14](screenshots/SSH%20&%20Security/) |
| Apache Deployment | [15-18](screenshots/Apache%20Web%20Server%20Deployment/) |

## Technical Documentation

- [Linux Administration Commands](documentation/linux-commands.md)
- [Networking and Connectivity](documentation/networking.md)
- [SSH Remote Administration](documentation/ssh-configuration.md)
- [Apache Web Server Deployment](documentation/apache-deployment.md)

## Repository Structure

```text
.
├── application/                    # Portfolio website
│   ├── index.html
│   ├── script.js
│   └── style.css
├── config/
│   └── app.conf                    # Example application configuration
├── documentation/
│   ├── apache-deployment.md
│   ├── linux-commands.md
│   ├── networking.md
│   └── ssh-configuration.md
├── scripts/
│   └── start.sh                    # Example Bash startup script
├── screenshots/                    # Implementation evidence
└── README.md
```

## Preview the Portfolio Application

From the repository root, start a local HTTP server:

```bash
cd application
python3 -m http.server 8080
```

Open http://localhost:8080 in a browser.

> External Google Fonts and Font Awesome resources require internet access.

## Deploy with Apache

The portfolio application can be deployed to an Ubuntu server with Apache2:

```bash
sudo apt update
sudo apt install apache2 -y
sudo cp -r application/. /var/www/html/
sudo chown -R www-data:www-data /var/www/html
sudo find /var/www/html -type d -exec chmod 755 {} \;
sudo find /var/www/html -type f -exec chmod 644 {} \;
sudo systemctl enable --now apache2
```

Validate the deployment:

```bash
apache2ctl configtest
curl -I http://localhost
systemctl is-active apache2
```

For the complete procedure, see [Apache Web Server Deployment](documentation/apache-deployment.md).

## Security and Operational Practices

- Run privileged commands only when required.
- Use SSH keys instead of passwords for remote authentication.
- Test key-based access before disabling password authentication.
- Validate Apache configuration before restarting services.
- Allow only the ports required for SSH and HTTP access.
- Back up important configuration and application files.
- Replace example usernames, IP addresses, hostnames, ports, and paths with environment-specific values.

## Troubleshooting Approach

The project uses a structured diagnostic workflow:

1. Confirm system and service state.
2. Verify network interface, address, and route.
3. Test DNS resolution.
4. Test IP and TCP connectivity.
5. Check the target application or listening port.
6. Review systemd and application logs.
7. Apply the smallest corrective change and verify it.

## Skills Overview

- Linux system administration
- Ubuntu server configuration
- Bash scripting
- systemd service administration
- Network troubleshooting
- OpenSSH remote administration
- UFW firewall configuration
- Apache2 deployment
- Git and GitHub
- Technical documentation
- Virtualization with Oracle VirtualBox

## Author

**Qaniya Naz**
Linux, Infrastructure, and Cloud Operations
