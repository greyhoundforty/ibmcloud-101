# Power Systems Virtual Servers

IBM Power Systems Virtual Servers run AIX, IBM i, and Linux workloads on IBM Power
hardware hosted in IBM Cloud data centers.

## Networking

### Subnets / IP Addressing
- Customer-defined and **private by default**.
- Public networking options:
    - Power → PER → Transit Gateway → VPC → Internet
    - Power → PER → Transit Gateway → Classic → Gateway Appliance → Internet
    - IBM Cloud managed public access *(limited port/firewall control)*

### Firewall / Gateways
- Network Security Groups

### Connectivity
- Direct Link 2.0 via Transit Gateway
- Load Balancing via VPC Load Balancer
- VPN via VPC VPN → Transit Gateway
- Interconnect via Transit Gateway

## Compute

- LPARs (Logical Partitions)
- Dedicated Hosts

## Storage

- All-flash storage, tiered by IOPS requirements.
- Replication supported with **Global Replication Services (GRS)**.
