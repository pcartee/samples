---
title: Platform forecast process
author: pcartee
date: "2025-10-10"
description: "Describes a platform capacity forecasting process, including scope, inputs, monthly cadence, forecast entry and maintenance rules, review and approval, and late-breaking capacity requests."
sidebar_position: 2
---

The end-to-end (E2E) capacity management process has multiple subprocesses. This
document focuses on platform forecasting and provides guidelines and principles
for generating the forecast. The documented process standardizes forecasting
across the infrastructure engineering organization.

:::note

In the 15-month rolling window, "T" stands for the month in which the team needs
the requested capacity. The numbers count months backward from T.

:::

## Purpose

The platform forecast supports proactive capacity and resource planning. It
aligns infrastructure supply with anticipated demand to optimize resource
utilization and minimize the risk of server unavailability. This signal supports
strategic decision-making across the supply chain and enables appropriate,
timely resource allocations.

## Scope

### In scope

The platform forecast includes:

- A forecast for all infrastructure service providers (platform teams) built on
  foundational and non-foundational platforms, both in cloud environments and
  on bare metal.
- A forecast for all SKUs that new capacity requires. This includes any
  new SKUs planned in the Master Production Schedule (MPS), even if they haven't
  completed qualification.
- A forecast for all divestments, where service providers return
  non-foundational or foundational capacity (for example, workload migrations
  between platforms and over-provisioned capacity).
- A forecast for all decommissioning activities, including replacement capacity
  and hardware returned from foundational platforms.
- **Tech refresh:** Forecast all tech refresh capacity needs and
  decommissioning activities.
- **IT-driven decommissioning programs:** Include all decommissioning plans.

### Out of scope

This document excludes customer forecasting. The process applies to services
that the infrastructure engineering organization manages. Other infrastructure
platforms can use the customer forecast tool.

## Forecast tool and cadence

### Tool

Enter all forecasts directly into the platform forecast tool; the tool doesn't
accept offline submissions. For step-by-step instructions, see the platform
forecasting playbook and training recording.

### Cadence

The platform forecast cycle is a 14-day process for generating a forecast with
monthly granularity over 15 months. Teams update the forecast monthly. The
14-day process starts when the Demand Planning team publishes demand, near the
end of each month.

The cadence begins with the publication of customer forecasts, followed by a
phased data-entry period.

- **Beginning:** The cycle starts when the Demand Planning team publishes demand.
- **Days 1 through 3:** Forecasts for non-foundational platforms (for example,
  coordination services and data pipelines).
- **Days 4 through 7:** Forecasts for foundational platforms (for example,
  elastic compute and container orchestration).
- **Day 8:** The Capacity Management team reviews and analyzes forecasts.
- **Days 9 through 10:** Finance and infrastructure leadership conduct the final
  review and approval.

:::note

The infrastructure finance controller oversees the calendar.

:::

## Platform forecast data input

### Primary inputs

These are the core drivers of the forecast calculation:

- **Customer demand:** The customer forecast (LOB forecast) captures
  incremental customer demand at monthly granularity. It forecasts customer
  needs for specific platforms, measured in vendable units.
  - **Signal scope:** The demand forecast includes foundational and
    non-foundational platforms, capacity divestments, and both committed and
    general availability (GA) demand.
  - **Data accountability:** The Demand Planning team collects all demand
    forecasts and is accountable for their output data. The demand signal
    should have less than 10% volatility within the T-4 lead time (four months
    before the requirement date), because platforms can't build supply within
    this window. Planners address late-breaking needs within the T-4 window on
    a best-effort basis; standard fulfillment isn't guaranteed.
  - **Approval:** LOBs and their financial planners review and approve all
    demand forecasts before the Demand Planning team publishes them. The
    infrastructure engineering organization doesn't align demand forecasts with
    LOBs and their financial controllers.
  - **Tool:** The Demand Planning team collects demand in the customer forecast
    tool.
- **Non-foundational platform demand:** Demand on other non-foundational or
  foundational platforms.
  - **Data accountability:** Platform and service capacity owners generate and
    enter capacity forecasts.
  - **Tool:** The platform forecast tool collects all demand.
- **Platform maintenance, strategic buffer, and hedge:** A composite of several
  strategic inputs, including:
  - **Hygiene (maintaining existing infrastructure):** Proactive replacement
    and maintenance of aging hardware to maintain operational stability and
    service health.
  - **Beachhead (supporting new platforms):** An initial strategic investment
    in capacity to establish and enable the launch of new services or
    platforms.
  - **Supply and demand hedge (managing risk):** A capacity buffer to protect
    against unexpected increases in customer demand or supply chain
    disruptions.

### Secondary inputs

These sources provide additional context and help refine the forecast with
incremental signals:

- New SKUs
- SKU qualification data
- IT tech-refresh plans
- Efficiency programs, migrations, and divestments

## Forecasting process

This process outlines the key principles and step-by-step procedures for
accurately forecasting server capacity needs in the platform forecast tool.

### Platform forecast outputs

- **Primary deliverable:** The foundational platform server capacity forecast
  outlines future server needs for core infrastructure.
- **Secondary deliverable:** The non-foundational platform forecast quantifies
  the needs of platforms built on the foundational layer in vendable units.
- **Forecast scope:** All outputs provide a 15-month rolling view with monthly
  granularity.

### 1. Understand core forecasting principles

Before entering data, understand the principles that govern the server forecast
calculation.

- **Focus on incremental needs:** The forecast must represent only new or
  additional capacity requirements. Don't include capacity that's already
  approved and awaiting fulfillment.
- **Incorporate anticipated platform efficiencies:** Account for reductions
  from new offerings (such as an on-demand compute offering that lowers server
  needs), reclaimed capacity, and infrastructure upgrades. Align the forecast with the
  efficiency initiative's roadmap.
- **Adhere to the forecast lock:** Don't increase the capacity forecast within
  the T-4 lead time. Because of server fulfillment and platform buildout lead
  times, late-breaking customer demand within T-4 can't trigger new supply. The
  team still fulfills that demand on a best-effort basis.
- **Calculate net requirements:** Calculate the final forecast by netting the
  existing supply pipeline (approved capacity awaiting rack-and-stack or
  platform buildout) against total demand. Net out any supply available in the
  GA pool to determine the new supply requirement. However, don't net supply
  against demand more than a quarter in advance.
- **Manage rollovers:** Identify any unmet capacity forecast from a previous
  cycle in the notes and **roll it over** into the next month's calculation.
- **Apply divestments correctly:** Apply divestments against demand only in the
  same month and at the same data center.

### 2. Create the initial forecast

When entering a new forecast, follow these guidelines for basis, aggregation,
and granularity.

- **Forecast basis:**
  - **Project-based:** Tie all forecasts to a specific project, not just a time
    period.
  - **Forecast type:** Categorize the demand accurately (for example, organic
    growth, migration, new projects, and tech refresh).
  - **Tech refresh:** Include a forecast for servers expected to return to the
    fleet following a tech refresh.
  - **Nonproduction workloads:** Forecast capacity needs for nonproduction
    workloads, such as user acceptance testing (UAT) environments.
- **Project aggregation:**
  - **Large projects:** Any project requiring more than 10% of the platform's
    capacity must have **a separate line item**.
  - **Small projects:** You can aggregate smaller projects into a single
    forecast line item.
- **Realistic ramp-up:** Follow a **realistic ramp-up profile**. Avoid
  front-loading all demand into the initial periods.
- **Lead-time granularity:**
  - **More than 12 months out (T-12+):** A forecast can be a placeholder signal
    against any data center.
  - **Less than 12 months out (T-12):** Specify the target data center
    accurately.

#### Meet monthly deadlines

- Submit forecast updates by the communicated deadline for each monthly cycle.
- The team processes updates submitted after the cutoff in the following
  monthly cycle.
- The team doesn't accept mid-cycle updates; it processes updates only
  according to the established monthly cycle.

### 3. Maintain and update the forecast

Use these rules to keep forecasts actionable:

- **Update existing line items:** Always update the existing project forecast
  line item. **Don't create a new one**, because the original retains
  previously approved values.
- **Use negative numbers only for divestments:** Use negative numbers only to
  forecast a **divestment** (the return of resources), not for general
  downward adjustments.
- **Reflect SKU conversions:** Accurately reflect any conversion to new SKUs
  based on qualification testing.
- **Avoid stale forecasts:** A forecast is stale if no one has updated or
  validated it for at least three months. The team disregards stale forecasts.

### 4. Platform forecast review and approval

Multiple review layers vet forecasts before final approval.

1. **Variance check and justification:** Any change that exceeds the
   significant-variance threshold requires a detailed justification. A change
   triggers the threshold when it's greater than the lower of 10% of the
   forecast or a fixed server count.
2. **Final approval:** After the reviews, the organization's capacity owner
   must approve the forecast every cycle to lock it as the official forecast.

**Rejected forecast:** The Capacity Management program managers try to resolve
all outstanding concerns so the forecast cycle can finish.

- If the team doesn't resolve issues in time, it rejects the forecast either
  completely or for specific platforms.
- After a rejection, the system automatically reverts to the most recently
  approved forecast (the plan of record).

**Platform forecast consumption:** The Demand Planning team should consume only
approved forecasts in downstream signals such as the MPS and data center power
and space planning.

## Late-breaking changes

The team fulfills late-breaking requests on a best-effort basis.

Urgent business requirements can change capacity needs and require the team to
order and implement servers on short notice, often outside the standard hardware request
process. Examples include:

- Addressing critical application needs.
- Responding to unexpected outages.
- Capitalizing on time-sensitive market opportunities.

To mitigate delays and their potential business impact, the process expedites
server ordering and brings capacity online. It uses the capacity owner's
expertise and authority to streamline decision-making and accelerate
deployment.

### Late-breaking request process

The capacity owner assesses the business impact and:

- Submits a hardware request below the executive-approval threshold.
- Works with the Supply Planning team to procure hardware.
- Collaborates with the site reliability engineering (SRE) team to release the
  capacity for use on time.

This process provides temporary relief. Submit the larger request through the
regular capacity procurement cycle. For the approval steps, see
[Platform capacity approval process](platform-capacity-approval-process.md).
