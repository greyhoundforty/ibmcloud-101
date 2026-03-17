// data.js — IBM Cloud 101 mindmap content
// Top-level nodes carry `color`; leaf/mid nodes carry optional `description` + `links`.
// mindmap.js inherits color down the tree — do not set color on child nodes.

window.mindmapData = {
  id: "root",
  label: "IBM Cloud 101",
  children: [
    {
      id: "iaas",
      label: "Infrastructure (IaaS)",
      color: "#F1C21B",
      children: [
        {
          id: "iaas-x86",
          label: "x86",
          children: [
            {
              id: "iaas-classic",
              label: "Classic IaaS (SoftLayer)",
              description: "IBM Cloud's original infrastructure platform built on SoftLayer. Uses a datacenter/pod networking model with VLAN-based IP allocation. Supports virtual servers, bare metal, dedicated hosts, and reserved instances.",
              links: [
                { text: "Classic Infrastructure overview", url: "https://cloud.ibm.com/docs/cloud-infrastructure?topic=cloud-infrastructure-getting-started-tutorial" }
              ]
            },
            {
              id: "iaas-vpc",
              label: "VPC (Virtual Private Cloud)",
              description: "Customer-defined IP space with fully isolated networking. Supports subnets, security groups (stateful, per-interface), network ACLs (stateless, per-subnet), public gateways, floating IPs, load balancers, VPN gateways, and Transit Gateway interconnect.",
              links: [
                { text: "VPC overview", url: "https://cloud.ibm.com/docs/vpc?topic=vpc-about-vpc" },
                { text: "VPC networking", url: "https://cloud.ibm.com/docs/vpc?topic=vpc-about-networking-for-vpc" },
                { text: "Virtual servers", url: "https://cloud.ibm.com/docs/vpc?topic=vpc-about-advanced-virtual-servers" },
                { text: "Block storage", url: "https://cloud.ibm.com/docs/vpc?topic=vpc-block-storage-about" }
              ]
            },
            {
              id: "iaas-vmware",
              label: "VMware",
              description: "VMware Cloud Foundation (VCF) on IBM Cloud. Available as VCF on Classic, VCF on VPC, VCFaaS (managed), or roll-your-own on bare metal.",
              links: [
                { text: "VMware on IBM Cloud", url: "https://cloud.ibm.com/docs/vmware-classic-journey?topic=vmware-classic-journey-vmware-bm-getting-started" }
              ]
            },
            {
              id: "iaas-ocpv",
              label: "OpenShift Virtualization",
              description: "Run virtual machines alongside containerized workloads on OpenShift clusters using KubeVirt-based OpenShift Virtualization.",
              links: [
                { text: "OpenShift Virtualization", url: "https://docs.openshift.com/container-platform/latest/virt/about_virt/about-virt.html" }
              ]
            }
          ]
        },
        {
          id: "iaas-power",
          label: "Power",
          description: "IBM Power Virtual Server — AIX, IBM i, and Linux workloads on Power hardware in IBM Cloud data centers. Connects to VPC and Classic via Transit Gateway (PER). Storage is all-flash, tiered by IOPS. Supports GRS for replication.",
          links: [
            { text: "Power Virtual Server overview", url: "https://cloud.ibm.com/docs/power-iaas?topic=power-iaas-getting-started" }
          ]
        }
      ]
    },
    {
      id: "containers",
      label: "Containers",
      color: "#FF6B6B",
      children: [
        {
          id: "containers-k8s",
          label: "Kubernetes",
          description: "IBM Cloud Kubernetes Service (IKS). Runs in Classic IaaS and VPC. Supports virtual and bare metal workers. IBM manages the control plane; customers manage worker nodes. Supports long-term reservations for higher discounts.",
          links: [
            { text: "IKS overview", url: "https://cloud.ibm.com/docs/containers?topic=containers-getting-started" }
          ]
        },
        {
          id: "containers-ocp",
          label: "OpenShift",
          description: "Red Hat OpenShift on IBM Cloud (ROKS). Runs in Classic, VPC, and Satellite. IBM manages the control plane. Full-featured developer platform supporting container and VM workloads, and a wide range of IBM middleware.",
          links: [
            { text: "ROKS overview", url: "https://cloud.ibm.com/docs/openshift?topic=openshift-getting-started" }
          ]
        },
        {
          id: "containers-ce",
          label: "Code Engine (Serverless)",
          description: "Kubernetes-based CaaS and FaaS. Supports web apps, batch jobs, and serverless functions. Designed for teams that want to deploy code without managing infrastructure.",
          links: [
            { text: "Code Engine overview", url: "https://cloud.ibm.com/docs/codeengine?topic=codeengine-getting-started" }
          ]
        }
      ]
    },
    {
      id: "observability",
      label: "Observability",
      color: "#2DD4BF",
      children: [
        {
          id: "obs-monitoring",
          label: "IBM Cloud Monitoring",
          description: "Powered by Sysdig. Supports orchestrated and non-orchestrated hosts. Enable Platform Metrics to collect metrics from IBM Cloud services (databases, COS buckets, serverless functions, etc.).",
          links: [
            { text: "Monitoring overview", url: "https://cloud.ibm.com/docs/monitoring?topic=monitoring-about-monitor" },
            { text: "Platform Metrics", url: "https://cloud.ibm.com/docs/monitoring?topic=monitoring-platform_metrics_working" }
          ]
        },
        {
          id: "obs-logging",
          label: "IBM Cloud Logging",
          description: "Powered by Mezmo. Supports orchestrated and non-orchestrated hosts. Enable Platform Logging to collect logs from IBM Cloud services.",
          links: [
            { text: "Logging overview", url: "https://cloud.ibm.com/docs/cloud-logs?topic=cloud-logs-getting-started" },
            { text: "Platform Logs", url: "https://cloud.ibm.com/docs/cloud-logs?topic=cloud-logs-cl-platform-logs" }
          ]
        },
        {
          id: "obs-atracker",
          label: "Activity Tracker / Routing",
          description: "Route auditing events (global and location-based) to an IBM Cloud Logging instance. Tracks API activity and configuration changes across IBM Cloud services.",
          links: [
            { text: "Activity Tracker Routing", url: "https://cloud.ibm.com/docs/atracker?topic=atracker-getting-started" }
          ]
        }
      ]
    },
    {
      id: "security",
      label: "Security",
      color: "#60A5FA",
      children: [
        {
          id: "sec-iam",
          label: "Identity and Access Management (IAM)",
          description: "IBM Cloud's centralized identity and access control system. Manages users, service IDs, API keys, access groups, and fine-grained resource policies across all IBM Cloud services.",
          links: [
            { text: "IAM overview", url: "https://cloud.ibm.com/docs/account?topic=account-iamoverview" }
          ]
        },
        {
          id: "sec-scc",
          label: "Security and Compliance Center",
          description: "Continuously monitor your IBM Cloud environment for security and compliance posture. Supports built-in and custom control libraries, compliance reports, and remediation guidance.",
          links: [
            { text: "Security and Compliance Center", url: "https://cloud.ibm.com/docs/security-compliance?topic=security-compliance-getting-started" }
          ]
        },
        {
          id: "sec-kp",
          label: "Key Protect / HPCS",
          description: "Key Protect: managed key management service using shared HSMs. Hyper Protect Crypto Services (HPCS): dedicated HSM with customer-controlled master key (Keep Your Own Key — KYOK).",
          links: [
            { text: "Key Protect overview", url: "https://cloud.ibm.com/docs/key-protect?topic=key-protect-getting-started-tutorial" },
            { text: "HPCS overview", url: "https://cloud.ibm.com/docs/hs-crypto?topic=hs-crypto-get-started" }
          ]
        },
        {
          id: "sec-sm",
          label: "Secrets Manager",
          description: "Store, manage, and lease secrets (API keys, credentials, certificates) with dynamic secrets support. Integrates with IAM and Key Protect for envelope encryption.",
          links: [
            { text: "Secrets Manager overview", url: "https://cloud.ibm.com/docs/secrets-manager?topic=secrets-manager-getting-started" }
          ]
        }
      ]
    },
    {
      id: "watsonx",
      label: "watsonx",
      color: "#C084FC",
      children: [
        {
          id: "wx-ai",
          label: "ai",
          description: "watsonx.ai — IBM's enterprise AI studio. Build, train, tune, and deploy foundation models and machine learning models. Supports IBM-curated and open-source models via a unified API.",
          links: [
            { text: "watsonx.ai overview", url: "https://www.ibm.com/products/watsonx-ai" },
            { text: "Docs", url: "https://cloud.ibm.com/docs/watsonx-ai" }
          ]
        },
        {
          id: "wx-gov",
          label: "governance",
          description: "watsonx.governance — AI risk and compliance management. Monitor AI models for drift, bias, and regulatory compliance. Integrates with third-party models (AWS SageMaker, Azure ML, etc.).",
          links: [
            { text: "watsonx.governance overview", url: "https://www.ibm.com/products/watsonx-governance" }
          ]
        },
        {
          id: "wx-data",
          label: "data",
          description: "watsonx.data — open, hybrid data lakehouse. Combines object storage, open table formats (Iceberg), and multiple query engines (Presto, Spark) to reduce data warehouse costs.",
          links: [
            { text: "watsonx.data overview", url: "https://cloud.ibm.com/docs/watsonxdata?topic=watsonxdata-getting-started" }
          ]
        }
      ]
    },
    {
      id: "databases",
      label: "Databases",
      color: "#A78BFA",
      children: [
        {
          id: "db-db2",
          label: "DB2",
          description: "IBM Db2 on Cloud and Db2 Warehouse. Fully managed relational database. Db2 Warehouse adds in-database analytics and columnar storage.",
          links: [
            { text: "Db2 on Cloud", url: "https://cloud.ibm.com/docs/Db2onCloud?topic=Db2onCloud-about" },
            { text: "Db2 Warehouse", url: "https://cloud.ibm.com/docs/Db2whc?topic=Db2whc-about" }
          ]
        },
        {
          id: "db-mysql",
          label: "MySQL",
          description: "IBM Cloud Databases for MySQL. Fully managed MySQL with automated backups, high availability, and VPC endpoint support.",
          links: [
            { text: "Databases for MySQL", url: "https://cloud.ibm.com/docs/databases-for-mysql?topic=databases-for-mysql-getting-started" }
          ]
        },
        {
          id: "db-cloudant",
          label: "Cloudant",
          description: "IBM Cloudant — fully managed distributed JSON document database based on Apache CouchDB. Strong consistency with multi-region replication.",
          links: [
            { text: "Cloudant overview", url: "https://cloud.ibm.com/docs/Cloudant?topic=Cloudant-getting-started-with-cloudant" }
          ]
        },
        {
          id: "db-postgres",
          label: "Postgres",
          description: "IBM Cloud Databases for PostgreSQL. Fully managed PostgreSQL with read replicas, automated backups, and point-in-time recovery.",
          links: [
            { text: "Databases for PostgreSQL", url: "https://cloud.ibm.com/docs/databases-for-postgresql?topic=databases-for-postgresql-getting-started" }
          ]
        },
        {
          id: "db-mongo",
          label: "MongoDB",
          description: "IBM Cloud Databases for MongoDB. Fully managed MongoDB with automated backups and VPC endpoint support.",
          links: [
            { text: "Databases for MongoDB", url: "https://cloud.ibm.com/docs/databases-for-mongodb?topic=databases-for-mongodb-getting-started" }
          ]
        },
        {
          id: "db-redis",
          label: "Redis",
          description: "IBM Cloud Databases for Redis. Fully managed Redis for caching, session management, and real-time data structures.",
          links: [
            { text: "Databases for Redis", url: "https://cloud.ibm.com/docs/databases-for-redis?topic=databases-for-redis-getting-started" }
          ]
        },
        {
          id: "db-es",
          label: "ElasticSearch",
          description: "IBM Cloud Databases for Elasticsearch. Fully managed Elasticsearch for full-text search and log analytics.",
          links: [
            { text: "Databases for Elasticsearch", url: "https://cloud.ibm.com/docs/databases-for-elasticsearch?topic=databases-for-elasticsearch-getting-started" }
          ]
        }
      ]
    },
    {
      id: "platform-auto",
      label: "Platform Automation",
      color: "#FB923C",
      children: [
        {
          id: "pa-schematics",
          label: "Schematics",
          description: "IBM Cloud Schematics — managed Terraform, Ansible, and Helm automation service. Runs IaC in IBM Cloud without managing a Terraform backend.",
          links: [
            { text: "Schematics overview", url: "https://cloud.ibm.com/docs/schematics?topic=schematics-getting-started" }
          ]
        },
        {
          id: "pa-projects",
          label: "IBM Cloud Projects",
          description: "Manage and deploy infrastructure-as-code configurations at scale. Provides lifecycle management, drift detection, and approval workflows for Deployable Architectures.",
          links: [
            { text: "IBM Cloud Projects", url: "https://cloud.ibm.com/docs/secure-enterprise?topic=secure-enterprise-understanding-projects" }
          ]
        },
        {
          id: "pa-da",
          label: "Deployable Architectures",
          description: "Pre-built, validated, and compliance-checked infrastructure patterns published in the IBM Cloud Catalog. Composable building blocks for regulated workloads.",
          links: [
            { text: "Deployable Architectures", url: "https://cloud.ibm.com/docs/secure-enterprise?topic=secure-enterprise-understand-module-da" }
          ]
        },
        {
          id: "pa-devops",
          label: "DevOps Pipelines",
          description: "IBM Cloud Continuous Delivery with Toolchains. Provides hosted Git (GitLab-based), CI/CD pipelines (Tekton), and a marketplace of integrations.",
          links: [
            { text: "Continuous Delivery overview", url: "https://cloud.ibm.com/docs/ContinuousDelivery?topic=ContinuousDelivery-getting-started" }
          ]
        }
      ]
    },
    {
      id: "backup",
      label: "Backup and Recovery",
      color: "#FACC15",
      children: [
        {
          id: "bkp-classic",
          label: "IBM Cloud Backup for Classic",
          description: "Agent-based backup for Classic IaaS virtual and bare metal servers. Supports file-level and bare-metal restore.",
          links: [
            { text: "IBM Cloud Backup (Classic)", url: "https://cloud.ibm.com/docs/Backup?topic=Backup-getting-started" }
          ]
        },
        {
          id: "bkp-ibm",
          label: "IBM Cloud Backup",
          description: "Managed backup service for IBM Cloud resources. Integrates with Block Storage snapshots and object storage targets.",
          links: [
            { text: "IBM Cloud Backup overview", url: "https://cloud.ibm.com/docs/Backup" }
          ]
        },
        {
          id: "bkp-vpc",
          label: "VPC Backup Policies",
          description: "Native VPC backup policies for automated block storage volume and boot volume snapshots. Define schedules and retention rules; snapshots stored in Cloud Object Storage.",
          links: [
            { text: "VPC Backup Policies", url: "https://cloud.ibm.com/docs/vpc?topic=vpc-backup-service-about&interface=ui" }
          ]
        },
        {
          id: "bkp-cobalt",
          label: "Cobalt Iron",
          description: "IBM partner backup solution — enterprise-grade data protection with centralized management. Available via IBM Cloud catalog.",
          links: [
            { text: "Cobalt Iron on IBM Cloud", url: "https://cloud.ibm.com/catalog/content/cobalt-iron" }
          ]
        },
        {
          id: "bkp-veeam",
          label: "Veeam (x86 and containers)",
          description: "Veeam Availability Suite on IBM Cloud. Supports backup and recovery for VMs, physical servers, and Kubernetes workloads on IBM Cloud infrastructure.",
          links: [
            { text: "Veeam on IBM Cloud", url: "https://cloud.ibm.com/docs/vmwaresolutions?topic=vmwaresolutions-veeam_considerations" }
          ]
        }
      ]
    }
  ]
};
