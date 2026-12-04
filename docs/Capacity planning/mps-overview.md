---
title: Master Production Schedule overview
author: pcartee
date: "2026-02-12"
description: Overview of a Master Production Schedule (MPS) process for forecasting server demand, balancing supply, and coordinating monthly build plans with original equipment manufacturers (OEMs).
sidebar_position: 5
---

This document explains how to manage the Master Production Schedule (MPS) process.

- This process applies to standard x86 servers.
- Other server architectures follow a separate schedule that another team manages.

## Key concepts

### Definition

The Master Production Schedule (MPS) is a long-term build plan that the Supply Planning team gives to server original equipment manufacturers (OEMs).

- The MPS specifies which products to manufacture, in what quantities, and on what schedule.
- The team updates the MPS monthly by region and server configuration.

### Publication schedule

- Each month, the Supply Planning team validates and revises the MPS to align with the demand-forecast update schedule.
- The team publishes the MPS and sends it to OEMs by email each month.

### Time horizon

The MPS covers the full material lead time for server production.

- For x86 servers, the typical material lead time is eight to nine months.
- Providing build direction eight to nine months in advance gives OEMs time to order the required components.

### Quantity planning

The MPS aligns the server build plan with demand.

- The Supply Planning team adjusts the MPS to balance the latest demand forecast with total supply.
- If supply exceeds demand, the team might reduce or postpone the MPS to address the excess.
- If demand exceeds supply, the team might increase the MPS to cover the shortage.

## Demand

Demand comes from the latest 15-month forecast that the Demand Planning team publishes.

- The team consolidates forecasted demand monthly in the demand forecasting system.
- The forecast includes all lines of business (LOBs) and platforms.
- The forecast reports demand by month, region, and required server configuration.
- The requested date is the expected server installation date at the data center.
- Demand includes open capacity request tickets and in-flight hardware deployments.

## Supply

The Supply Planning team measures supply using the following:

- Supply on hand
- Future MPS deliveries
- Expected returns (if applicable)

The team determines supply on hand from the asset database and an inventory dashboard.

## Compare supply and demand

A supply and demand report calculates the difference between supply and forecasted demand at the server stock keeping unit (SKU) level.

- The team adjusts the MPS to balance the latest demand forecast with total supply.
- The team allocates supply excesses or shortages to the appropriate server platform.
- Leadership reviews the proposed MPS adjustments at a weekly meeting. After approval, the Supply Planning team updates and publishes the MPS.

## Schedule revisions

The team maintains the MPS by region, month, and server configuration.

- The team typically schedules MPS revisions for months beyond the quoted material lead time, which is often eight to nine months.
- The MPS month reflects the OEM's expected delivery timing.
- After delivery, the team integrates the servers before handing them off to the customer.
