---
title: Supply buildout process
author: pcartee
date: "2026-04-14"
description: End-to-end guide to capacity request approvals, supply allocation, hardware deployments, partial fulfillment, server returns, and server decommissioning.
sidebar_position: 4
---

This document describes the supply buildout process for platform capacity requests. Use it as an instructional guide and workflow reference.

## Capacity request approvals

Before building out supply, get an approved capacity request ticket.

- **Required approval chain:**
  - Line of business (LOB) review
  - Architect review
  - Security review
  - Supply Planning review
  - LOB leadership review
  - Finance controller review
  - Infrastructure leadership review

- If the request exceeds the executive-approval threshold, the weekly executive supply and demand meeting must also approve it.

- After the ticket has all seven approvals, it can proceed to allocation and supply buildout.

## Supply review

After the ticket receives approval, decide how to fulfill it: from on-hand supply, with a new deployment, or with a combination of both.

## On-hand allocation

To fulfill a request from on-hand supply, the request must meet all of the following criteria:

- **Configuration:** One of the standard server configurations.
- **Network:** The standard data center network fabric.
- **Quantity:** Enough supply is on hand to meet the requested quantity.
- **Location:** The request is for a company-owned data center.

If the request meets these criteria:

- Allocate the supply within 24 hours of ticket approval.
- Add the assets to the ticket.
- Update the asset database with the ticket ID and allocation details.

## Hardware deployment

You need a hardware deployment if the request requires a nonstandard configuration (for example, a storage appliance), a specialized network, a specific location or rack, or a quantity that on-hand supply can't meet.

The following criteria determine who submits the deployment:

- The Supply Planning team submits the deployment if the ticket includes a clearly defined bill of materials (BOM) for a company-owned data center.
- The requester or someone on their team submits the deployment if the request has a nonstandard BOM or is for a regional or colocation data center.

The deployment review board meets weekly. Submit deployments by the published cutoff to make that week's review.

Fulfillment can take 8 to 12 weeks. The Infrastructure Provisioning team and the Supply Planning team jointly provide the estimated time of arrival (ETA). After the review board approves a deployment:

- The Supply Planning team links the approved deployment to the ticket.
- The Infrastructure Provisioning team emails the Supply Planning team and the requester when it completes the work.
- The Supply Planning team adds the assets to the ticket.
- The Supply Planning team updates the asset database with the ticket ID.
- After deployment, automation updates the asset's allocation status.

## Partial allocation and deployment (not preferred; infrequent)

The request must meet the same criteria as an on-hand allocation (standard configuration, network, and company-owned data center). You might need a partial allocation and deployment when on-hand supply doesn't have the requested quantity or required rack diversity. If on-hand supply can fulfill only part of the request:

- Allocate the available supply and add the assets to the ticket.
- Update the asset database to reflect the allocation.
- Submit a deployment for the remainder. The remaining work follows the [hardware deployment](#hardware-deployment) process.

## Server returns to on-hand supply

Before returning a server to on-hand supply, confirm that it meets the following requirements:

- It has useful life remaining (see the depreciation schedule).
- It has a standard configuration.
- It uses the standard network fabric.
- It's installed in a full rack.

If someone allocated the asset and started a logical build, revert those changes. Contact the platform team for help with steps 1 through 3, and the service delivery team for step 4.

1. Wipe the Master Boot Record (MBR).
2. Power down the hosts.
3. Confirm that the host inventory system no longer lists the asset tag.
4. Don't modify the hostname; leave it in its raw state.

## Server decommissioning (full racks only)

### Prerequisites for the asset owner

To make sure decommissioning succeeds, complete these prerequisites:

- Create a program name, or work with the project manager (PM) to create one, and associate all decommissioned assets with it in the asset database.
- Forecast the decommission with the PM team.
- Remove assets from production.
- Turn off monitoring so site teams don't receive alerts or tickets for the assets.
- Get the decommissioner role in the asset database.
- Update provisioning ownership (if applicable).
- PXE boot assets with the latest approved disk-wipe image.

### Start decommissioning

After completing the prerequisites, start decommissioning as follows:

1. **Find the assets to decommission:** Search for the assets in the asset database and confirm that you have permission to decommission them. You need the decommissioner role.
2. **Remove the assets from production:** Confirm that the assets are no longer part of the active infrastructure.
3. **Set the disposition status:** In the asset database, change the asset's disposition status to **Decommission requested**. This starts the decommissioning process.
4. **Wait through the cooldown period:** A 24-hour cooldown begins after you set the disposition status. To cancel decommissioning during this period, clear the disposition status.
5. **Complete the process after the cooldown:** Decommissioning becomes irreversible after the 24-hour cooldown. After a successful PXE boot, the host runs the wipe software, and the asset's owner changes to the wipe automation account. The IT team now owns the wipe process.

### After decommissioning starts

After the 24-hour cooldown, the asset moves through several stages before the site team can physically remove it from the data center.

#### Asset ownership

After the cooldown and a successful PXE boot, the IT team assumes responsibility for the asset, and your team is no longer responsible for it.

#### Drive wipe

The approved disk-wipe image securely erases all drives in the asset. The information security team approves this process. The wipe works only if the asset PXE boots with the approved image.

#### Wipe outcomes

- **All drives wiped:** The asset is ready for secure resale or removal from company facilities.
- **One or more drives fail to wipe:** The site team removes the failed drives and records them in the asset database. These drives follow the media chain-of-custody workflow for tracking and handling.

#### Asset disposition

After the wipe succeeds, the asset database sets the asset's disposition status to **Decommissioned**. A sustainability policy then determines the asset's next step (for example, resale, recycling, stock retention, or break-fix).

The asset database then marks the asset as ready to unrack.

#### Data center operations

The Data Center Operations team uses a mobile app to monitor and prioritize the removal of decommissioned assets, with a focus on space-constrained locations. When an asset is ready to unrack, the app notifies the team.

- If the wipe succeeded on all drives, the team verifies the asset details and removes the asset physically and logically.
- If any drives failed to wipe, the team removes the failed drives, validates their details (serial number, make, and model), and records them in the asset database to maintain the chain of custody.
