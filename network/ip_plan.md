# Module 2: IP Plan (VLSM of 192.168.20.0/24)

| Group | Devices | Network | Subnet mask | First host | Last host | Broadcast | Gateway |
|---|---|---|---|---|---|---|---|
| Staff | 50 | 192.168.20.0 | 255.255.255.192 (/26) | 192.168.20.1 | 192.168.20.62 | 192.168.20.63 | 192.168.20.1 |
| Developers | 25 | 192.168.20.64 | 255.255.255.224 (/27) | 192.168.20.65 | 192.168.20.94 | 192.168.20.95 | 192.168.20.65 |
| Guests | 10 | 192.168.20.96 | 255.255.255.240 (/28) | 192.168.20.97 | 192.168.20.110 | 192.168.20.111 | 192.168.20.97 |

## Developers network
Star topology with one switch, three PCs and one server.

| Link | Cable | Reason |
|---|---|---|
| Each PC to switch | Copper straight-through | Connects different device types |
| Server to switch | Copper straight-through | Connects different device types |

**Advantage of star:** one failed cable affects only one device.
**Disadvantage:** if the switch fails, the whole network stops.
