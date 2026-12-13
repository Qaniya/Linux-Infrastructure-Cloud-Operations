# Linux Infrastructure & Cloud Operations

A hands-on portfolio project demonstrating Linux administration, networking, SSH security, system services, and Apache web server deployment in an Ubuntu virtual machine.

## Technologies

- Ubuntu Linux
- Bash
- Linux networking and DNS tools
- OpenSSH
- UFW
- Apache2
- systemd
- Git and GitHub
- Oracle VirtualBox
- HTML, CSS, and JavaScript

## Implemented Topics

- System information and filesystem management
- Users, groups, ownership, permissions, and ACLs
- Process and disk usage monitoring
- Bash scripts and systemd services
- IP address and route inspection
- DNS and network connectivity testing
- Listening-port and firewall inspection
- SSH installation and remote access
- Apache virtual host deployment
- Screenshot evidence for completed tasks

## Repository Structure

```text
.
├── application/                    # Portfolio web application
├── config/
│   └── app.conf                    # Example application configuration
├── documentation/
│   ├── linux-commands.md           # Linux administration commands
│   ├── networking.md               # Network troubleshooting
│   ├── ssh-configuration.md        # SSH setup and verification
│   └── apache-deployment.md        # Apache deployment procedure
├── scripts/
│   └── start.sh                    # Example application startup script
├── screenshots/                    # Evidence organized by implementation area
└── README.md
```

## Lab Environment

- Host: Windows 11
- Virtualization: Oracle VirtualBox
- Guest: Ubuntu Linux
- SSH access: Remote terminal connection to the Ubuntu guest
- Web server: Apache2

## Documentation

- [Linux Administration Commands](documentation/linux-commands.md)
- [Networking and Connectivity](documentation/networking.md)
- [SSH Remote Administration](documentation/ssh-configuration.md)
- [Apache Web Server Deployment](documentation/apache-deployment.md)

## Preview the Portfolio Page

Open `application/index.html` in a browser, or serve the directory with Python:

```bash
cd application
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

> Some browser fonts and icons load from external CDNs; an internet connection may be required for them to appear.

## Notes

The command examples use Ubuntu's package and service names. Run commands that modify system configuration with `sudo`, and adjust usernames, IP addresses, paths, and domain names for your own environment.

## Author

Qaniya Naz
