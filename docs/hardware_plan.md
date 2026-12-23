# Module 1: Hardware and OS Plan

## Lab PC specifications
| Item | Value |
|---|---|
| CPU | Intel(R) Core(TM) i5-10310U CPU @ 1.70GHz |
| Motherboard | HP 8723 |
| RAM | 16 GB |
| Storage | Micron 2200S NVMe SSD, 256 GB |

## Staff workstation (budget PKR 120,000)
| Component | Choice | Reason | Approx. price (PKR) |
|---|---|---|---|
| CPU | Intel Core i3-12100 | 4 cores, built-in graphics, enough for office work | 25,000 |
| Motherboard | H610M DDR4 | Low cost, supports 12th gen CPUs | 25,000 |
| RAM | 16 GB DDR4 3200 | Smooth multitasking | 28,500 |
| Storage | 512 GB SATA SSD | Fast boot at low cost | 18,500 |
| Power supply | 450 W | Enough headroom | 8,000 |
| Case | Micro-ATX | Fits the board | 5,000 |
| **Total** | | | **110,000** |

## Small server (budget PKR 300,000)
| Component | Choice | Reason | Approx. price (PKR) |
|---|---|---|---|
| CPU | Intel Core i5-12400 | 6 cores, 12 threads for several services | 48,500 |
| Motherboard | B760M DDR4 | Better power delivery and expansion | 35,500 |
| RAM | 32 GB (2 x 16 GB) DDR4 | Containers and file sharing, dual channel | 57,000 |
| Storage | 2 x 1 TB NVMe SSD (RAID 1) | Data survives if one drive fails | 78,000 |
| Power supply | 650 W | Stable supply, room to upgrade | 18,000 |
| Case | Airflow case | Cooling for long running hours | 10,000 |
| **Total** | | | **247,000** |

Prices are approximate, from Pakistani online listings (December 2026). PSU and case prices are estimates.

## Operating systems
**Developers: Windows with a Linux virtual machine.** Developers keep Windows office tools and get a real Linux environment without repartitioning the disk. A broken VM can be restored from a snapshot.
**Risk:** the VM shares CPU and RAM with Windows, so it can run slowly under heavy load.

**Server: Ubuntu Server LTS.** It is free, stable and well documented.
