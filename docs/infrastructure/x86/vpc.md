# VPC (Virtual Private Cloud)

[IBM Cloud VPC](https://www.ibm.com/think/topics/iaas) is the modern cloud-native infrastructure platform with customer-defined networking, native security features, and a wide range of compute and storage options. VPC is ideal for new workloads or when migrating from other cloud providers due to its superior networking and security features.

## Networking

### Subnets / IP Space

- [Subnets](https://cloud.ibm.com/docs/vpc?topic=vpc-about-subnets-vpc&interface=ui) are networks created within a VPC. Subnets are a fundamental mechanism within VPC used to allocate addresses to individual resources (such as Virtual server instances). Subnets are bound to a single zone; however, they can reach all other subnets within a VPC, across a region. 

- [Public Gateways](https://cloud.ibm.com/docs/vpc?topic=vpc-about-public-gateways&interface=ui) can be attached to subnets for egress and return traffic within a VPC zone.

- [Virtual network interfaces (vNICs)](https://cloud.ibm.com/docs/vpc?topic=vpc-vni-about) are are logical abstractions of a network interface in a subnet. It can be attached to a target resource, providing that resource with network connectivity. 

- [Floating IPs](https://cloud.ibm.com/docs/vpc?topic=vpc-fip-about) are IP addresses that are provided by the system and are reachable from the public internet. 

- [Public IP Address Ranges (PAR)](https://cloud.ibm.com/docs/vpc?topic=vpc-about-par) is a contiguous set of public IPs that you can reserve and bind to a VPC in an availability zone. You can route the IPs in the range to a target resource in the VPC, such as a virtual server instance, VNF appliance, or other compute resource.

### Firewall / Gateway

VPC uses native features in place of Classic gateway appliances:

| Feature | Scope | Type |
|---|---|---|
| [Network ACLs](https://cloud.ibm.com/docs/vpc?topic=vpc-using-acls) | Subnet level | Stateless |
| [Security Groups](https://cloud.ibm.com/docs/vpc?topic=vpc-using-security-groups&interface=ui) | Network interface level | Stateful |
| [VNF (Virtual Network Functions)](https://cloud.ibm.com/docs/vpc?topic=vpc-about-vnf) | Custom 3rd-party images | `Depends on image` |

### Direct Link

Sometimes also referred to as [Direct Link 2.0](https://cloud.ibm.com/docs/dl), this is the recommended solution for private connectivity to IBM Cloud. It provides a private, high-bandwidth, low-latency connection between your on-premises network and your VPC infrastructure.

- [Direct Link Connect](https://cloud.ibm.com/docs/dl?topic=dl-how-to-order-ibm-cloud-dl-connect): Provides private access to the IBM Cloud infrastructure and any other clouds that are linked to your service provider through your local IBM Cloud data center. 
- [Direct Link Dedicated](https://cloud.ibm.com/docs/dl?topic=dl-how-to-order-ibm-cloud-dl-dedicated): Allows customers to end a single-tenant, fiber-based cross-connect into the IBM Cloud network.

### Load Balancing
IBM Cloud® provides two families of load balancers for VPC, Application Load Balancer for VPC (ALB) and Network Load Balancer for VPC (NLB)

- [Application Load Balancer (ALB)](https://cloud.ibm.com/docs/vpc?topic=vpc-load-balancers-about&interface=ui)
- [Network Load Balancer (NLB)](https://cloud.ibm.com/docs/vpc?topic=vpc-network-load-balancers&interface=ui)

### [VPN](https://cloud.ibm.com/docs/vpc?topic=vpc-vpn-overview)

- [Site-to-Site VPN](https://cloud.ibm.com/docs/vpc?topic=vpc-using-vpn)
- [Client-to-Site VPN](https://cloud.ibm.com/docs/vpc?topic=vpc-vpn-client-to-site-overview)

### Additional Networking

- [Transit Gateway](https://cloud.ibm.com/docs/transit-gateway?topic=transit-gateway-about) — interconnect IBM Cloud services over the private network.
- **Flow Logs** — collect and store IP traffic data going to/from a VPC.
- [Virtual Private Endpoint Gateways (VPEs)](https://cloud.ibm.com/docs/vpc?topic=vpc-about-vpe&interface=ui)

## Compute

| Service | Notes |
|---|---|
| [Virtual Servers](https://cloud.ibm.com/docs/vpc?topic=vpc-about-advanced-virtual-servers) | Large family of x86 and s390x profiles, including[Spot](https://cloud.ibm.com/docs/vpc?topic=vpc-spot-instances-virtual-servers) and [Burstable](https://cloud.ibm.com/docs/vpc?topic=vpc-burstable-virtual-servers) instances |
| [Bare Metal](https://cloud.ibm.com/docs/vpc?topic=vpc-about-bare-metal-servers) | |
| Dedicated Hosts | You can create a dedicated host to carve out a single-tenant compute node, free from users outside of your organization |
| Reserved Instances | Larger discount rate for Virtual and bare metal servers with longer term commitments. |

 > _See this [document](https://cloud.ibm.com/docs/vpc?topic=vpc-about-advanced-virtual-servers#how-are-vsis-different) for the major differences between VPC and Classic compute offerings._

## Storage

| Service | Notes |
|---|---|
| [Block Storage](https://cloud.ibm.com/docs/vpc?topic=vpc-block-storage-about) | [Snapshots](https://cloud.ibm.com/docs/vpc?topic=vpc-snapshots-vpc-about&interface=ui) and [Backup Policies](https://cloud.ibm.com/docs/vpc?topic=vpc-backup-service-about&interface=ui) supported |
| [File Shares](https://cloud.ibm.com/docs/vpc?topic=vpc-file-storage-vpc-about&interface=ui) | |
| [Cloud Object Storage (COS)](https://cloud.ibm.com/docs/cloud-object-storage?topic=cloud-object-storage-about-cloud-object-storage&interface=ui) | |
