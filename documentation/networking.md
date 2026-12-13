# Networking and Connectivity

This guide summarizes networking checks used in the Ubuntu lab environment.

## Interface and Address Information

```bash
ip addr
ip link
hostname -I
```

Use an interface name shown by `ip link` for interface-specific commands:

```bash
ip addr show <interface>
ip route show
```

## Routes and Gateways

```bash
ip route
ip route get 8.8.8.8
ip neigh
```

Identify the default gateway with:

```bash
ip route | grep default
```

## DNS Resolution

```bash
getent hosts example.com
nslookup example.com
dig example.com
```

The DNS server configuration is normally available in `/etc/resolv.conf`.

## Connectivity Testing

```bash
ping -c 4 127.0.0.1
ping -c 4 8.8.8.8
ping -c 4 example.com
```

Test a remote TCP service by port:

```bash
nc -vz <host> <port>
curl -I http://<host>
```

## Listening Services and Connections

```bash
ss -tulpn
sudo ss -tulpn
sudo ss -tunap
netstat -tulpn
```

## Troubleshooting Sequence

Work from the interface information through the route, DNS, and TCP checks above. A failure at one layer is isolated by continuing only to the next layer:

1. Interface state and address
2. Default route
3. DNS resolution
4. IP connectivity
5. Target service or port

## Implementation Evidence

- [IP address configuration](../screenshots/Networking%20&%20Connectivity/07-ip-address-configuration.PNG)
- [Network routing](../screenshots/Networking%20&%20Connectivity/08-network-routing.PNG)
- [DNS resolution](../screenshots/Networking%20&%20Connectivity/09-dns-resolution.PNG)
- [Network connectivity](../screenshots/Networking%20&%20Connectivity/10-network-connectivity.PNG)
- [Listening ports](../screenshots/Networking%20&%20Connectivity/11-listening-ports.PNG)

## Related Guides

- [Linux Administration Commands](linux-commands.md)
- [SSH Remote Administration](ssh-configuration.md)
- [Apache Web Server Deployment](apache-deployment.md)