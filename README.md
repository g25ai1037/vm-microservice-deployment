# Microservice Deployment Using Virtual Machines

## Project Overview
This project demonstrates the deployment of a simple microservice-based application using Ubuntu virtual machines created in Oracle VirtualBox.

## Objectives
- Create and configure multiple virtual machines
- Deploy a Node.js-based microservice
- Demonstrate service execution and testing

## System Architecture
- Host OS: Windows
- Virtualization Tool: Oracle VirtualBox
- VM-2: Infrastructure and environment validation
- VM-3: Application deployment VM
- Network: NAT-based virtual network

## Technology Stack
- Ubuntu 24.04 LTS
- Node.js
- Express.js
- npm

## Microservice Details
The microservice is built using Node.js and Express.js. It runs on port 3000 and returns a simple JSON response to confirm successful deployment.

## How to Run the Service
```bash
npm install
node index.js
