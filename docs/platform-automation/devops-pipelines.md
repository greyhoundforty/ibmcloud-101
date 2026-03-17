# IBM Cloud DevOps Pipelines

[IBM Cloud Continuous Delivery](https://cloud.ibm.com/docs/ContinuousDelivery) provides
toolchain-based CI/CD pipelines.

## Toolchains
A toolchain is a set of integrated tool integrations (GitHub, Artifactory, Slack, etc.)
combined with pipeline definitions.

## Pipeline types

| Type | Description |
|---|---|
| **Classic Pipeline** | GUI-based, stage/job model |
| **Tekton Pipeline** | Kubernetes-native, YAML-based pipeline definitions |

Tekton is the recommended approach for new pipelines.
