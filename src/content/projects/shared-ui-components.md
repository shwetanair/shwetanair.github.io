---
title: 'Reusable components and a shared npm module'
summary: 'Material Design React components and an internal npm module that other teams adopted instead of asking for raw data.'
decision: 'Ship a reusable view and edit component instead of exposing raw financial data to other teams.'
role: 'Designed, built and published'
order: 4
tags: [components, npm, design-systems]
stack: [React, Redux, Material Design, npm]
results:
  - 'Shared across 3 teams.'
  - 'Core UI, access and security components used across 3 applications.'
---

Internal Copart work. When an external team asked for raw financial data, I built a reusable component that views and edits it. Data and access stay governed by the owning app and the host app.
