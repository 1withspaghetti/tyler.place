---
title: 'Designing a Vehicle Telemetry System'
desc: "An offline-first, life-sync dashboard for Cal Poly's Supermilage Team in the 2026 competition"
date: '2026-04-01'
edited: '2026-12-08'

coverAlt: 'a car dashboard showing speed, efficiency, and a map view'
---

<!-- svelte-ignore script_context_deprecated -->
<script lang="ts" context="module">
    export { default as cover } from "./cover.png?post-cover&as=picture"
    export { default as lqip } from "./cover.png?lqip"
</script>

During my first year on [Cal Poly's Supermilage Team](https://sites.google.com/view/calpolysupermileage/home), I was tasked with designing and implementing a method of gathering telemetry from our hyper-efficient vechicle which we use to compete in the [Shell Eco Marathon](https://www.shellecomarathon.com/).

The data originated from a custom-build [vesc-based motor controller](https://www.vesclabs.com/), which reported stats such as current amperage and voltage. What it doesn't record accurately, however, is the distance that the car has actually traveled. For that, the car used a hall effect sensor with a magnet on the wheel to record every wheel spin.

My task was to collect this data and then: 
1. Display it to the diver
2. Relay it to the people in the stands
3. Persist the data for later analysis

I did have some old code from 2 years ago to work off of. It used an esp32-based chip to host a webserver, and a phone in the cockpit acting as a dashboard would query that webserver and display some simple stats. It did not, however, send that information anywhere else or store it.


