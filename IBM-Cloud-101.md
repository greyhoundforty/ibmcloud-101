# IBM Cloud 101

## [Infrastructure (IaaS)](https://www.ibm.com/think/topics/iaas)

### x86
- Classic IaaS (SoftLayer)
	- Networking
		- Subnets / IP Space
			- Follows a Datacenter and Pod model where IBM Cloud defines networking space for customers by VLAN
			- Need to consider on-prem overlap of subnets in the 10.0.0.0/8 IP Space
		- Firewall / Gateway
			- Juniper vSRX
			- ATT vRouter
			- Fortinet FSA
			- BYOGWA
		- Direct Link
			- Direct Link 1.0 (EOM / new orders only in ATL or SNG)
			- Direct Link 2.0
		- Load Balancing
			- Cloud Load Balancer
			- Global Load Balancer
		- VPN
			- Classic SSL VPN (please no)
			- Gateway appliance
			- Roll your own
		- Interconnect via Transit Gateway
	- Compute
		- Virtual Servers
		- Bare Metal Servers
		- Dedicated Hosts
		- Reserved Instances (virtual)
	- Storage
		- Block (ISCSI) 
		- File (NFS and Linux only)
- [VPC (Virtual Private Cloud)](https://www.ibm.com/think/topics/iaas)
	- [Networking](https://cloud.ibm.com/docs/vpc?topic=vpc-about-networking-for-vpc)
		- [Subnets / IP Space](https://cloud.ibm.com/docs/vpc?topic=vpc-about-subnets-vpc&interface=ui)
			- Customer defined IP Space
			- [Can attach Public Gateways to allow egress and return traffic](https://cloud.ibm.com/docs/vpc?topic=vpc-about-public-gateways&interface=ui)
			- Can use vNICs to move IPs between services
			- [Attach Floating IPs to allow inbound access to compute resources](https://cloud.ibm.com/docs/vpc?topic=vpc-fip-about)
			- [Supports Public IP Address Ranges](https://cloud.ibm.com/docs/vpc?topic=vpc-about-par)
		- Firewall / Gateway
			- Uses native VPC features in place of these classic offerings
				- [Network Access Groups. It is applied at the subnet level (Stateless)](https://cloud.ibm.com/docs/vpc?topic=vpc-using-acls) 
				- [Security Groups. It is applied at the network interface level: (Stateful)](https://cloud.ibm.com/docs/vpc?topic=vpc-using-security-groups&interface=ui)
				- [VNF (Virtual network functions). Custom 3rd-party images for advanced security, routing, and firewalls. Currently all BYOL](https://cloud.ibm.com/docs/vpc?topic=vpc-about-vnf)
		- [Direct Link 2.0](https://cloud.ibm.com/docs/dl)
			- [Direct Link Connect](https://cloud.ibm.com/docs/dl?topic=dl-how-to-order-ibm-cloud-dl-connect)
			- [Direct Link Dedicated](https://cloud.ibm.com/docs/dl?topic=dl-how-to-order-ibm-cloud-dl-dedicated)
		- [Load Balancing](https://cloud.ibm.com/docs/vpc?topic=vpc-nlb-vs-elb)
			- [Application Load Balancer](https://cloud.ibm.com/docs/vpc?topic=vpc-load-balancers-about&interface=ui)
			- [Network Load Balancer](https://cloud.ibm.com/docs/vpc?topic=vpc-network-load-balancers&interface=ui)
		- [VPN](https://cloud.ibm.com/docs/vpc?topic=vpc-vpn-overview)
			- [Site to Site](https://cloud.ibm.com/docs/vpc?topic=vpc-using-vpn)
			- [Client to Site](https://cloud.ibm.com/docs/vpc?topic=vpc-vpn-client-to-site-overview)
		- [Transit Gateway: Interconnect IBM Cloud services via  over the private network.](https://cloud.ibm.com/docs/transit-gateway?topic=transit-gateway-about)
		- FlowLogs: Enables the collection and storage about the IP traffic going to and from a VPC.
		- [Virtual Private Endpoint Gateways (VPEs)](https://cloud.ibm.com/docs/vpc?topic=vpc-about-vpe&interface=ui)
	- Compute
		- [Virtual Servers](https://cloud.ibm.com/docs/vpc?topic=vpc-about-advanced-virtual-servers)
			- [Spot Instances](https://cloud.ibm.com/docs/vpc?topic=vpc-spot-instances-virtual-servers)
			- [Burstable Instances](https://cloud.ibm.com/docs/vpc?topic=vpc-burstable-virtual-servers)
		- [Bare Metal](https://cloud.ibm.com/docs/vpc?topic=vpc-about-bare-metal-servers)
		- Dedicated Hosts
		- Reserved Instances (virtual and bare metal)
	- Storage
		- [Block](https://cloud.ibm.com/docs/vpc?topic=vpc-block-storage-about)
			- [Block Snapshots](https://cloud.ibm.com/docs/vpc?topic=vpc-snapshots-vpc-about&interface=ui)
			- [Backup Policies](https://cloud.ibm.com/docs/vpc?topic=vpc-backup-service-about&interface=ui)
		- [File Shares](https://cloud.ibm.com/docs/vpc?topic=vpc-file-storage-vpc-about&interface=ui)
			- 
		- [Cloud Object Storage](https://cloud.ibm.com/docs/cloud-object-storage?topic=cloud-object-storage-about-cloud-object-storage&interface=ui)
- VMware
	- VCF on Classic
	- VCF on VPC
	- VCFaaS
	- Roll Your Own
- OpenShift Virtualization

### Power
- Networking
	- Subnets / IP Addressing
		- Customer defined and private by default
		- Public networking
			- Power > PER > Transit Gateway > VPC > Internet
			- Power > PER > Transit Gateway > Classic > Gateway Appliance > Internet
			- Enable IBM Cloud managed public access. Limited support for opening custom ports or firewalling
	- Firewall / Gateways
		- Network Security Groups
	- Direct Link 2.0 via Transit Gateway
	- Load Balancing
		- Via VPC Load Balancer
	- VPN
		- Via VPC VPN > Transit Gateway 
	- Interconnect via Transit Gateway
- Compute
	- LPARs
	- Dedicated Hosts
- Storage
	- All flash based but tiered based on IOP requirements
	- Replication with GRS

## Containers

### Kubernetes
- Runs in Classic IaaS and VPC
- Supports Virtual and Bare metal workers
- IBM manages the control plane the customer, customer manages the worker nodes where their workloads run
- Supports long term reservations for higher discounts

### OpenShift
- Runs in Classic IaaS, VPC, and Satellite 
- Supports virtual and bare metal workers 
- IBM manages the control plane the customer, customer manages the worker nodes where their workloads run
- Supports long term reservations for higher discounts
- Full featured developer platform for container and virtual machine workloads. Supports a wide variety of IBM middleware

### Code Engine (Serverless)
- Kubernetes based Containers as a Service (CaaS) and Functions as a Service (FaaS) offering
- Supports web apps, batch jobs, and serverless functions
- For customers that just want to push code and not worry about underlying infrastructure 

## Observability

### [IBM Cloud Monitoring](https://cloud.ibm.com/docs/monitoring?topic=monitoring-about-monitor)
- Powered by Sysdig
- Supports orchestrated and non-orchestrated hosts
- Customers can enable [Platform Metrics](https://cloud.ibm.com/docs/monitoring?topic=monitoring-platform_metrics_working) to be collected from your deployed IBM services (Databases, Object Storage buckets, serverless functions, etc)

### [IBM Cloud Logging](https://cloud.ibm.com/docs/cloud-logs?topic=cloud-logs-getting-started)
- Powered by Mezmo 
- Supports orchestrated and non-orchestrated hosts
- Customers can enable [Platform Logging](https://cloud.ibm.com/docs/cloud-logs?topic=cloud-logs-cl-platform-logs) to be collected from your deployed IBM services (Databases, Object Storage buckets, serverless functions, etc)

### [Activity Tracker / Routing](https://cloud.ibm.com/docs/atracker?topic=atracker-getting-started)
- Allows you to route auditing events, both global and location-based event data to an IBM Cloud Logging instance

## Security

### Identify and Access Management (IAM)

### Security and Compliance Center

### Key Protect / HPCS

### Secrets Manager

## watsonx

### ai

### governance

### data

## Databases

### DB2
- DB2 on Cloud
- DB2 Warehouse

### Mysql

### Cloudant

### Postgres

### MongoDB

### Redis

### ElasticSearch

## Platform Automation

### Schematics

### IBM Cloud Projects

### Deployable Architectures

### DevOps Pipelines

## Backup and Recovery

### IBM Cloud Backup for Classic

### IBM Cloud Backup

### VPC Backup Policies

### Cobalt Iron

### Veeam (x86 and containers)
