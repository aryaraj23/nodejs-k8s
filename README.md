# Node.js Kubernetes Deployment

This project demonstrates deployment of a Node.js application on a self-managed Kubernetes cluster using kubeadm on AWS EC2.

## Components

- Node.js application
- Docker containerization
- Kubernetes Deployment
- Kubernetes Service (NodePort)
- AWS EC2 (1 Master + 1 Worker)

## Deployment

```bash
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
