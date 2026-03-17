# Classic IaaS (SoftLayer)

Classic IaaS is IBM Cloud's original infrastructure platform, built on SoftLayer. It offers a wide range of compute options, including virtual servers, bare metal servers, and dedicated hosts. Classic IaaS is ideal for workloads that require high performance bare metal compute at a lower cost point, and for customers who need to maintain existing SoftLayer environments. 

> _When targeting new workloads, consider VPC due to its superior networking and security features. VPC is recommended for new workloads or when migrating from other cloud providers._

## Networking

The Classic network follows a **Datacenter and Pod** model where IBM Cloud defines networking space for customers. Subnets are assigned to VLANs within a datacenter, and customers can create virtual/bare metal servers within those subnets.

### Subnets / IP Space
- Each Dataceter has a unique public and private IP space defined by IBM Cloud. 
- When considering Direct Link/VPN, consider on-prem overlap of subnets in the `10.0.0.0/8` IP space. 
- Outside of Datacenter closures, Subnets are not moved between datacenters, but **may** be moved between pods within a datacenter with proper planning/justification.

### Firewall / Gateway Appliances

Virtual Servers can use Security Groups to control ingress and egress traffic at the network interface level, but Bare Metal Servers require the use of Gateway Appliances for advanced network control. These devices allow for more advanced network configurations, such as custom routing, firewall rules, and VPN termination. Options include:

- [Juniper vSRX](https://cloud.ibm.com/docs/vsrx?topic=vsrx-about-ibm-cloud-juniper-vsrx)
- [ATT vRouter](https://cloud.ibm.com/docs/virtual-router-appliance?topic=virtual-router-appliance-about-the-vra)
- [Fortinet FSA](https://cloud.ibm.com/docs/fortigate-10g?topic=fortigate-10g-getting-started)
- [BYOA (Bring Your Own Gateway Appliance](https://cloud.ibm.com/docs/gateway-appliance?topic=gateway-appliance-order-byoa)
- [Shared Hardware Firewall](https://cloud.ibm.com/docs/hardware-firewall-shared?topic=hardware-firewall-shared-getting-started)

> _FortiGate Security Appliance 10Gbps and Shared Hardware Firewall are expected to reach end of support on 31 December 2026. For Fortigate see the [migration options](https://cloud.ibm.com/docs/vsrx?topic=vsrx-exploring-firewalls#migration-options-fortigate-10g-ibm-shared-firewall) documentation. For Shared Hardware Firewall, consider migrating to a virtual firewall or VPC as their is no direct replacement in Classic._

### Direct Link
- [Direct Link 1.0](https://cloud.ibm.com/docs/direct-link?topic=direct-link-eom-announcement) — **End of Marketing** / new orders only in ATL or SNG for existing customers.
- [Direct Link 2.0](https://cloud.ibm.com/docs/dl?topic=dl-get-started-with-ibm-cloud-dl) — available globally and recommended for new connectivity needs.

### Load Balancing
- Cloud Load Balancer
- Global Load Balancer

### VPN
- Classic SSL VPN *(avoid where possible)*
- Gateway appliance
- Roll your own

### Interconnect Classic, VPC, and Power Systems 
- [Transit Gateway](https://cloud.ibm.com/docs/transit-gateway?topic=transit-gateway-about)

## Compute

- Virtual Servers
- Bare Metal Servers
- Dedicated Hosts
- Reserved Instances (virtual)

## Storage

- **Block** — iSCSI
- **File** — NFS (Linux only)
