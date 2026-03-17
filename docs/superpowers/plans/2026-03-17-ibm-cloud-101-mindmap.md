# IBM Cloud 101 Interactive Mindmap — Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page interactive radial mindmap of IBM Cloud services using D3.js v7, served as static files on GitHub Pages.

**Architecture:** Four files (index.html, style.css, data.js, mindmap.js) with no build step. D3.js loaded from CDN. `data.js` defines the content tree; `mindmap.js` owns all rendering and interaction logic. Nodes are pill-shaped SVG rects colored by branch, with click-to-expand and double-click popup interactions.

**Tech Stack:** D3.js v7 (CDN), IBM Plex Sans + IBM Plex Mono (Google Fonts), vanilla JS (ES6), CSS custom properties.

---

## File Map

| File | Responsibility |
|---|---|
| `index.html` | HTML shell — loads fonts, D3 CDN, CSS, JS in correct order |
| `style.css` | All visual styles — theme, nodes, edges, popup, animations, reset button |
| `data.js` | Mindmap content — exports `window.mindmapData` as a plain JS object |
| `mindmap.js` | D3 layout, SVG rendering, zoom/pan, click/double-click, popup logic |

---

## Task 1: index.html

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create the HTML shell**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>IBM Cloud 101</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div id="mindmap"></div>

  <div id="popup" class="popup hidden" role="dialog" aria-modal="true">
    <div class="popup-inner">
      <button class="popup-close" aria-label="Close">&times;</button>
      <h2 class="popup-title"></h2>
      <p class="popup-description"></p>
      <ul class="popup-links"></ul>
    </div>
  </div>

  <button id="reset-btn" title="Reset view">&#8635;</button>

  <script src="https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"></script>
  <script src="data.js"></script>
  <script src="mindmap.js"></script>
</body>
</html>
```

- [ ] **Step 2: Verify it loads in browser**

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 — expect a blank dark page with no console errors.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add HTML shell for interactive mindmap"
```

---

## Task 2: data.js

**Files:**
- Create: `data.js`

This file sets `window.mindmapData` — a plain nested object. No imports/exports (no build step). `color` is set only on direct children of root (top-level categories) and is inherited visually by `mindmap.js`. `description` and `links` are omitted from root and top-level category nodes.

- [ ] **Step 1: Create data.js with full content tree**

```js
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
```

- [ ] **Step 2: Verify data loads**

With the dev server running, open browser console at http://localhost:8000 and run:
```js
console.log(window.mindmapData.children.length) // expect: 8
console.log(window.mindmapData.children.map(d => d.label))
```

- [ ] **Step 3: Commit**

```bash
git add data.js
git commit -m "feat: add mindmap content data structure"
```

---

## Task 3: style.css

**Files:**
- Create: `style.css`

- [ ] **Step 1: Create style.css**

```css
/* ── Reset & base ─────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #0d1117;
  --surface: #161b22;
  --surface-2: #21262d;
  --border: rgba(255,255,255,0.08);
  --text-primary: #e6edf3;
  --text-muted: #8b949e;
  --font-sans: 'IBM Plex Sans', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
  --root-bg: #1e3a5f;
  --root-text: #e6edf3;
  --transition: 200ms ease;
}

html, body {
  width: 100%; height: 100%;
  overflow: hidden;
  background: var(--bg);
  color: var(--text-primary);
  font-family: var(--font-sans);
}

#mindmap {
  width: 100vw; height: 100vh;
}

/* ── SVG nodes ────────────────────────────────────────────── */
.node rect {
  rx: 20px; ry: 20px;        /* pill shape */
  stroke-width: 1.5px;
  fill-opacity: 0.12;
  transition: fill-opacity var(--transition), stroke-opacity var(--transition);
  cursor: pointer;
}

.node rect:hover {
  fill-opacity: 0.28;
  stroke-opacity: 1;
}

.node.has-content rect {
  cursor: crosshair;
}

.node text {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 400;
  fill: var(--text-primary);
  pointer-events: none;
  dominant-baseline: central;
}

.node.root rect {
  fill: var(--root-bg);
  fill-opacity: 1;
  stroke: #4d7fa8;
  stroke-width: 1.5px;
}

.node.root text {
  font-size: 14px;
  font-weight: 600;
  fill: var(--root-text);
}

.node.collapsed rect {
  fill-opacity: 0.2;
}

/* ── SVG links ────────────────────────────────────────────── */
.link {
  fill: none;
  stroke-width: 1.5px;
  stroke-opacity: 0.5;
  transition: stroke-opacity var(--transition);
}

.link.highlighted {
  stroke-opacity: 1;
}

/* ── Popup ────────────────────────────────────────────────── */
.popup {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  backdrop-filter: blur(4px);
  transition: opacity var(--transition);
}

.popup.hidden {
  display: none;
}

.popup-inner {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 28px 32px;
  max-width: 520px;
  width: 90vw;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 24px 48px rgba(0,0,0,0.5);
}

.popup-close {
  position: absolute;
  top: 14px; right: 16px;
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: 22px;
  cursor: pointer;
  line-height: 1;
  transition: color var(--transition);
}
.popup-close:hover { color: var(--text-primary); }

.popup-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
  padding-right: 24px;
  color: var(--text-primary);
}

.popup-description {
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.popup-description:empty { display: none; }

.popup-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.popup-links li a {
  font-family: var(--font-mono);
  font-size: 12px;
  color: #60A5FA;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: color var(--transition);
}

.popup-links li a::before {
  content: '→';
  opacity: 0.6;
}

.popup-links li a:hover {
  color: #93c5fd;
}

/* ── Reset button ─────────────────────────────────────────── */
#reset-btn {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background var(--transition), color var(--transition);
  z-index: 10;
}

#reset-btn:hover {
  background: var(--surface);
  color: var(--text-primary);
}

/* ── Scrollbar ────────────────────────────────────────────── */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
```

- [ ] **Step 2: Verify styles load**

Refresh http://localhost:8000 — expect dark background, no layout errors in console.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add mindmap theme and component styles"
```

---

## Task 4: mindmap.js — layout and rendering

**Files:**
- Create: `mindmap.js`

This task builds the SVG rendering. No interactions yet — just the static radial tree drawn on screen.

Key D3 concepts used:
- `d3.hierarchy(data)` — converts the nested JS object into a D3 node tree
- `d3.tree().size([2 * Math.PI, radius])` — radial layout, x=angle(radians), y=radius
- `d3.linkRadial().angle(d => d.x).radius(d => d.y)` — curved bezier edges
- Node color inheritance: walk up `node.ancestors()` to find the top-level category color

`countLeaves(node)` is used to weight the angular separation between subtrees.

- [ ] **Step 1: Create mindmap.js with layout and rendering**

```js
// mindmap.js — D3 v7 radial mindmap

(function () {
  // ── Config ────────────────────────────────────────────────
  const PADDING = 120;      // px from edge to outermost nodes
  const ROOT_R  = 36;       // root node half-width
  const NODE_H  = 26;       // node pill height
  const NODE_PX = 14;       // horizontal padding inside pill

  // ── Helpers ───────────────────────────────────────────────

  /** Count leaf nodes in a subtree (used for angular weighting). */
  function countLeaves(node) {
    if (!node.children || node.children.length === 0) return 1;
    return node.children.reduce((s, c) => s + countLeaves(c), 0);
  }

  /** Walk up the hierarchy to find the color set on the top-level category. */
  function branchColor(node) {
    if (!node.parent) return '#ffffff';         // root
    if (!node.parent.parent) return node.data.color || '#ffffff'; // top-level
    return branchColor(node.parent);
  }

  /** Convert polar (angle, radius) to Cartesian (x, y). */
  function radialPoint(angle, radius) {
    return [(radius) * Math.cos(angle - Math.PI / 2),
            (radius) * Math.sin(angle - Math.PI / 2)];
  }

  // ── Dimensions ────────────────────────────────────────────
  const W = window.innerWidth;
  const H = window.innerHeight;
  const radius = Math.min(W, H) / 2 - PADDING;

  // ── SVG setup ─────────────────────────────────────────────
  const svg = d3.select('#mindmap')
    .append('svg')
    .attr('width', W)
    .attr('height', H);

  const zoomGroup = svg.append('g');

  const g = zoomGroup.append('g')
    .attr('transform', `translate(${W / 2},${H / 2})`);

  // ── Zoom ──────────────────────────────────────────────────
  const zoom = d3.zoom()
    .scaleExtent([0.2, 4])
    .on('zoom', event => {
      zoomGroup.attr('transform', event.transform);
    });

  svg.call(zoom);

  // Store default transform for reset
  const defaultTransform = d3.zoomIdentity.translate(W / 2, H / 2);
  svg.call(zoom.transform, defaultTransform);

  // Reset button
  d3.select('#reset-btn').on('click', () => {
    svg.transition().duration(400)
      .call(zoom.transform, defaultTransform);
  });

  // ── Tree layout ───────────────────────────────────────────
  const tree = d3.tree()
    .size([2 * Math.PI, radius])
    .separation((a, b) => {
      const wa = countLeaves(a);
      const wb = countLeaves(b);
      // Weighted separation: larger subtrees get more arc
      return (wa + wb) / 2 / (a.depth || 1);
    });

  // ── Build hierarchy ───────────────────────────────────────
  // Start with all children collapsed; user expands manually.
  function buildHierarchy(data) {
    const root = d3.hierarchy(data);
    // Collapse everything except root's direct children
    root.descendants().forEach(d => {
      d._id = d.data.id;
      if (d.depth > 1 && d.children) {
        d._children = d.children;
        d.children = null;
      }
    });
    return root;
  }

  let root = buildHierarchy(window.mindmapData);

  // ── Render groups (links behind nodes) ────────────────────
  const linkGroup = g.append('g').attr('class', 'links');
  const nodeGroup = g.append('g').attr('class', 'nodes');

  // ── Main render function ───────────────────────────────────
  function render() {
    // Recompute layout
    tree(root);

    const descendants = root.descendants();
    const links      = root.links();

    // Measure text to size pills
    const tempText = svg.append('text').style('font-size', '12px').style('font-family', "'IBM Plex Sans', sans-serif");

    // ── Links ─────────────────────────────────────────────
    const linkSel = linkGroup.selectAll('.link')
      .data(links, d => d.target._id);

    linkSel.enter()
      .append('path')
      .attr('class', 'link')
      .merge(linkSel)
      .attr('stroke', d => branchColor(d.target))
      .attr('d', d3.linkRadial()
        .angle(d => d.x)
        .radius(d => d.y));

    linkSel.exit().remove();

    // ── Nodes ─────────────────────────────────────────────
    const nodeSel = nodeGroup.selectAll('.node')
      .data(descendants, d => d._id);

    const nodeEnter = nodeSel.enter()
      .append('g')
      .attr('class', d => {
        const classes = ['node'];
        if (!d.parent) classes.push('root');
        if (d._children) classes.push('collapsed');
        if (d.data.description || (d.data.links && d.data.links.length))
          classes.push('has-content');
        return classes.join(' ');
      });

    nodeEnter.append('rect');
    nodeEnter.append('text');

    const nodeUpdate = nodeEnter.merge(nodeSel);

    nodeUpdate.attr('transform', d => {
      const [x, y] = radialPoint(d.x, d.y);
      return `translate(${x},${y})`;
    });

    // Size and style each pill
    nodeUpdate.each(function(d) {
      const el = d3.select(this);
      const isRoot = !d.parent;
      const label = d.data.label;
      const color = isRoot ? '#4d7fa8' : branchColor(d);

      // Measure text width
      tempText.text(label);
      const tw = tempText.node().getComputedTextLength() || label.length * 7;
      const pw = isRoot ? Math.max(tw + NODE_PX * 2, ROOT_R * 2) : tw + NODE_PX * 2;
      const ph = isRoot ? 40 : NODE_H;

      el.select('rect')
        .attr('x', -pw / 2)
        .attr('y', -ph / 2)
        .attr('width', pw)
        .attr('height', ph)
        .attr('rx', ph / 2)
        .attr('ry', ph / 2)
        .attr('stroke', color)
        .style('fill', isRoot ? 'var(--root-bg)' : color);

      el.select('text')
        .text(label)
        .attr('text-anchor', 'middle')
        .style('font-size', isRoot ? '14px' : '12px')
        .style('font-weight', isRoot ? '600' : '400');
    });

    // Update class list on re-render (collapsed state may have changed)
    nodeUpdate.attr('class', d => {
      const classes = ['node'];
      if (!d.parent) classes.push('root');
      if (d._children && !d.children) classes.push('collapsed');
      if (d.data.description || (d.data.links && d.data.links.length))
        classes.push('has-content');
      return classes.join(' ');
    });

    nodeSel.exit().remove();
    tempText.remove();
  }

  render();

  // Expose for interactions (Task 5)
  window._mindmap = { root, render, tree, g, svg, zoom, defaultTransform };

})();
```

- [ ] **Step 2: Verify the tree renders**

Refresh http://localhost:8000. Expect:
- Dark background
- Root "IBM Cloud 101" node at center
- 8 colored branch nodes radiating outward
- Curved colored edges connecting them
- No console errors

- [ ] **Step 3: Commit**

```bash
git add mindmap.js
git commit -m "feat: add D3 radial tree layout and static rendering"
```

---

## Task 5: mindmap.js — click/expand, hover, popup

**Files:**
- Modify: `mindmap.js`

Add click-to-expand/collapse, hover edge highlighting, double-click popup, and Esc/outside-click to close popup. These additions go inside the IIFE, after the `render()` call at the bottom.

- [ ] **Step 1: Add interaction handlers after the render() call in mindmap.js**

Replace the final two lines of mindmap.js (the `render();` call and the `window._mindmap = ...` line, which sit just before the closing `})();` of the IIFE) with the block below. The `})();` IIFE closing must remain as the very last line of the file.

```js
  render();

  // ── Expand / collapse on single click ─────────────────────
  function toggle(d) {
    if (d.children) {
      d._children = d.children;
      d.children = null;
    } else if (d._children) {
      d.children = d._children;
      d._children = null;
    }
  }

  nodeGroup.on('click', function(event, d) {
    if (!d.parent) return;             // root — no-op
    event.stopPropagation();
    toggle(d);
    render();
  });

  // ── Hover: highlight edge path to root ────────────────────
  nodeGroup.on('mouseover', function(event, d) {
    if (!d.parent) return;
    const ancestorIds = new Set(d.ancestors().map(a => a._id));
    linkGroup.selectAll('.link')
      .classed('highlighted', l => ancestorIds.has(l.target._id));
  });

  nodeGroup.on('mouseout', function() {
    linkGroup.selectAll('.link').classed('highlighted', false);
  });

  // ── Popup on double-click ─────────────────────────────────
  const popup      = document.getElementById('popup');
  const popupTitle = popup.querySelector('.popup-title');
  const popupDesc  = popup.querySelector('.popup-description');
  const popupLinks = popup.querySelector('.popup-links');
  const popupClose = popup.querySelector('.popup-close');

  function openPopup(d) {
    const { label, description, links } = d.data;
    if (!description && (!links || !links.length)) return;

    popupTitle.textContent = label;
    popupDesc.textContent  = description || '';

    popupLinks.innerHTML = '';
    (links || []).forEach(({ text, url }) => {
      const li = document.createElement('li');
      const a  = document.createElement('a');
      a.href = url;
      a.textContent = text;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      li.appendChild(a);
      popupLinks.appendChild(li);
    });

    popup.classList.remove('hidden');
  }

  function closePopup() {
    popup.classList.add('hidden');
  }

  nodeGroup.on('dblclick', function(event, d) {
    event.stopPropagation();
    openPopup(d);
  });

  popupClose.addEventListener('click', closePopup);

  popup.addEventListener('click', function(event) {
    if (event.target === popup) closePopup();
  });

  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') closePopup();
  });

  // Prevent SVG double-click zoom from fighting with popup
  svg.on('dblclick.zoom', null);

  window._mindmap = { root, render, tree, g, svg, zoom, defaultTransform };
```

- [ ] **Step 2: Verify all interactions work**

Open http://localhost:8000 and test:
1. Single-click a top-level node → children expand/collapse
2. Hover a node → edge path back to root highlights
3. Double-click a leaf node (e.g. "VPC") → popup opens with description and links
4. Double-click a category node (e.g. "Security") → no popup (no content)
5. Press Esc → popup closes
6. Click outside popup → popup closes
7. Click reset button (bottom-right) → view re-centers

- [ ] **Step 3: Commit**

```bash
git add mindmap.js
git commit -m "feat: add expand/collapse, hover highlight, and popup interactions"
```

---

## Task 6: Final polish and GitHub Pages setup

**Files:**
- Create: `.nojekyll` (empty file — tells GitHub Pages to skip Jekyll processing)
- Verify: no absolute paths, all resources relative

- [ ] **Step 1: Create .nojekyll**

```bash
touch .nojekyll
```

- [ ] **Step 2: Final browser check**

Open http://localhost:8000 and verify:
- All 8 branches render with correct colors
- Expand/collapse works at all depth levels
- All popup links open in new tab
- Zoom and pan feel smooth
- Reset button works
- No console errors

- [ ] **Step 3: Commit everything**

```bash
git add .nojekyll
git commit -m "feat: add .nojekyll for GitHub Pages compatibility"
```

- [ ] **Step 4: Push branch and open PR**

```bash
git push -u origin claude/zealous-shtern
gh pr create --title "feat: IBM Cloud 101 interactive radial mindmap" \
  --body "Replaces MkDocs site with an interactive D3.js radial mindmap. Static HTML/CSS/JS, no build step, ready for GitHub Pages."
```
