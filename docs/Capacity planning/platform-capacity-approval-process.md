---
title: Platform capacity approval process
author: pcartee
date: "2025-10-10"
description: Describes the review, approval, and fulfillment process for platform capacity requests from lines of business and non-foundational platforms, including roles, required information, and stakeholder responsibilities.
sidebar_position: 3
---

This document describes how stakeholders review, approve, and fulfill platform capacity requests.

## Purpose

This process governs the review and approval of platform capacity requests that lines of business (LOBs) and non-foundational platforms submit to platform teams, such as compute, storage, and data services, for fulfillment.

## Process flow

:::note
Complete the following six steps in order.
:::

### Capacity request submission

**Owner:** LOB capacity requester

- The LOB requester notifies their Demand Planner of a platform capacity request.
- The requester must include the business driver, platform, resource type (for example, vCPU, RAM, or sellable unit), quantity, need-by date, and business justification.

**Output:** An email submitted to the LOB Demand Planner.

### LOB demand planner review

**Owner:** LOB Demand Planner (see [Roles and responsibilities](#roles-and-responsibilities))

- Validate the request for completeness and accuracy.
- Consult the platform capacity owner to determine whether sufficient capacity is available.
- Translate the platform resource request into a capital expenditure (CapEx) estimate.
- Prepare an approval request email with the business driver, resource type, quantity, need-by date, justification, and CapEx estimate.
- Include these stakeholders in the email: the capacity requester, LOB capacity owner, LOB financial controller, platform demand planner, platform capacity owner, infrastructure finance, and capacity management program managers.

**Output:** An email requesting approval, sent to the LOB capacity owner and financial controller.

### Line-of-business capacity owner review

**Owner:** LOB capacity owner (see [Roles and responsibilities](#roles-and-responsibilities))

- Review the request for alignment with strategic business priorities and capacity objectives.
- Verify the timing and accuracy of resource requirements.
- Approve or modify the request, or request clarification as needed.

**Output:** The LOB capacity owner provides feedback by email as needed and sends an approval email.

### LOB financial controller review

**Owner:** LOB Financial Controller (see [Roles and responsibilities](#roles-and-responsibilities))

- Review the financial implications of the request.
- Validate budget alignment with fiscal constraints and forecasts.
- Approve or reject the request, or request modifications to ensure financial compliance.

**Output:** The LOB Financial Controller provides feedback by email as needed and sends an approval email.

### Notify platform stakeholders of approved demand

**Owner:** LOB Demand Planning Team

- Share the fully approved request with the Platform Demand Planner and platform capacity owner.
- Include a breakdown by resource type (for example, vCPU, GPU, or TB of storage), need-by month, and data center.

**Output:** An email notifying the Platform Demand Planner and platform capacity owner of the approved demand.

### Platform acknowledgment, review, and response

**Owner:** platform capacity owner

- Review the approved request for feasibility against existing platform constraints, such as supply availability, deployment timelines, and architectural dependencies.
- Notify the LOB Demand Planner and other stakeholders of any issues or risks that might affect timely fulfillment.

**Output:** An email acknowledging receipt of the approved demand and identifying any fulfillment constraints or risks.

### Platform approval guidelines

Each platform team publishes its own approval and allocation guidelines. Check them before you approve or reject a request.

## Roles and responsibilities

### Line-of-business roles

| Role | Responsibilities |
| --- | --- |
| Demand planner | Validates requests, estimates CapEx, and coordinates approvals for the LOB. |
| Finance controller | Confirms that the request fits the LOB's budget and fiscal plan. |
| Capacity owner | Approves requests against the LOB's business priorities and capacity objectives. |
| Capacity point of contact | Gathers requirements from engineering teams and submits requests. |
| Capacity team | Supports the capacity owner with analysis and tracking. |

### Platform roles

| Role | Responsibilities |
| --- | --- |
| Platform demand planner | Tracks approved demand for the platform and feeds it into the forecast. |
| Infrastructure finance | Reviews platform spending and capital plans. |
| Capacity management program manager | Coordinates the forecast and approval cycle across platforms. |
| Platform capacity owner | Confirms that the platform can fulfill the request and flags constraints or risks. |
| Infrastructure engineering | Builds and delivers the platform capacity. |
