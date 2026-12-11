---
title: 'Designing a Vehicle Telemetry System'
desc: "An offline-first, life-sync dashboard for Cal Poly's Supermilage Team in the 2026 competition"
date: '2026-04-08'
edited: '2026-12-08'

coverAlt: 'a car dashboard showing speed, efficiency, and a map view'
---

<script lang="ts" module>
    export { default as cover } from "./cover.png?post-cover&as=picture"
    export { default as lqip } from "./cover.png?lqip"

    import PostImage from "#lib/components/PostImage.svelte"

    import infrastructure_diagram from "./infrastructure_diagram.png?post-image&as=picture"
    import infrastructure_diagram_lqip from "./infrastructure_diagram.png?lqip"

    import driver_screen_1 from "./driver_screen_1.png?post-image&as=picture"
    import driver_screen_1_lqip from "./driver_screen_1.png?lqip"
    import driver_screen_2 from "./driver_screen_2.png?post-image&as=picture"
    import driver_screen_2_lqip from "./driver_screen_2.png?lqip"

    import spectator_screen_1 from "./spectator_screen_1.png?post-image&as=picture"
    import spectator_screen_1_lqip from "./spectator_screen_1.png?lqip"
    import spectator_screen_2 from "./spectator_screen_2.png?post-image&as=picture"
    import spectator_screen_2_lqip from "./spectator_screen_2.png?lqip"
</script>

During my first year on [Cal Poly's Supermilage Team](https://sites.google.com/view/calpolysupermileage/home), I was tasked with designing and implementing a method of gathering telemetry from our hyper-efficient vechicle which we use to compete in the [Shell Eco Marathon](https://www.shellecomarathon.com/).

## The Data

The data originated from a custom-build [vesc-based motor controller](https://www.vesclabs.com/), which reported stats such as current amperage and voltage. What it doesn't record accurately, however, is the distance that the car has actually traveled. For that, the car used a hall effect sensor with a magnet on the wheel to record every wheel spin. The table of data values is below.

| Name         | Description                                                             |
| ------------ | ----------------------------------------------------------------------- |
| tempMosfet   | The temperature of the mosfet on the motor controller                   |
| tempMotor    | Temperature of the motor                                                |
| motorCurrent | The average amps fed to the motor since the last update                 |
| inputCurrent | The average input amps into the motor controller since the last update  |
| dutyCycle    | The current duty cycle of the motor                                     |
| tacho        | The absolute total revolutions (Via hall effect sensor)                 |
| rpm          | The revolutions per minute of the car's wheels (Via hall effect sensor) |
| volts        | The current voltage into the motor                                      |
| wattHours    | The total watt hours that have been consumed since the motor controller |
| error        | The fault code, if any, currently reported by the motor controller      |

My task was to collect this data and then:

1. Display it to the diver
2. Relay it to the people in the stands
3. Persist the data for later analysis

I did have some old code from 2 years ago to work off of. It used an esp32-based chip to host a webserver, and a phone in the cockpit acting as a dashboard would query that webserver and display some simple stats. It did not, however, send that information anywhere else or store it. This was a good starting point though.

My main designed built off the existing system to also use the phone's cellular connection to upload the data to the cloud. From there, it could be synced to other clients and saved for later. I also changed the connection method between the car and phone to use BLE (Bluetooth Low Energy) to be more energy efficient (which was the entire goal of the competition), and not conflict with the phone's internet access.

The phone itself could also collect more data for me, including GPS location and heading. It may be a lot less accurate than something like a [ZED-F9P](https://www.sparkfun.com/sparkfun-gps-rtk-sma-breakout-zed-f9p-qwiic.html) with RTK positioning, but it was cheap and used less power. On a higher budget, I would love to set up a module like this for more advanced data collection.

## Infrastructure Design

For this Car -> Phone -> Cloud data pipeline to work well, it needed to be resilient to errors such as a lack of cellular connection. Because of this, I designed the phone application with a *local-first philosophy*. It was built as a PWA (Progressive Web App) to run on any phone and work offline despite being a website. Additionally, it stored all data it received in a local [IndexedDB ](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) and synced the data when a connection was available. This was a great call as, during the competition, connection dropped multiple times.

The final decision was that of cloud infrastructure. We wanted and easy live sync, a relational, and notable free database. Some considerations included [Supabase](https://supabase.com/), any [PostgreSQL](https://www.postgresql.org/) DB attached to [ElectricSQL](https://electric.ax/), and [Pocketbase](https://pocketbase.io/). For one reason or another such as pricing or data retention, we actually decided against these options and went with a typical serverless backend with manual webhook sync using [Cloudflare Workers](https://www.cloudflare.com/products/workers/) and [Durable Objects](https://www.cloudflare.com/products/durable-objects/). This way, we had full control over the sync functionality and a generous free-tier. I'm not sponsored, just a big fan of their products. (Although, if someone from Cloudflare is reading this, feel free to [hit us up](https://sites.google.com/view/calpolysupermileage/contact-us)!)

<PostImage src={infrastructure_diagram} lqip={infrastructure_diagram_lqip} />

## The Dashboard

The final task was to design a dashboard for the driver and spectators. It is imperative that the driver is aware of their current status for quick decision making, efficiency, and their own safety. The client application, in addition to collecting and proxying data to the server, shows a screen with multiple scrollable views containing the telemetry data as well as additional calculations derived from the data. It also shows a top-down google maps view so the driver and spectators know the car's current location and any upcoming turns during the race.

<PostImage src={driver_screen_1} lqip={driver_screen_1_lqip} />
<PostImage src={driver_screen_2} lqip={driver_screen_2_lqip} />

Spectators also get access to a similar interface, minus the buttons for trip control. This data can be replayed and viewed at any point in time using the spectator controls, so the team can study the data or go over a previous race.

This spectator interface is also built to be public, meaning anybody in the stands can, for example, scan a QR code on the car and view a clone of the current driver dashboard. This does not necessarily help us in our goals, but data transparency is good and makes the race more enjoyable for everybody.

<PostImage src={spectator_screen_1} lqip={spectator_screen_1_lqip} />
<PostImage src={spectator_screen_2} lqip={spectator_screen_2_lqip} />

## Analysis

Because the software provides a replay feature that allows us to closely analyze specific segments of the race, we can carefully examine the startup phase for the most efficient ramp-up profile. By repeatedly reviewing the acceleration period from 0 MPH to the target cruising speed, we were able to determine which ramp-up profile produced the most efficient results.

A key objective during this analysis was to minimize transient spikes in current, as these correspond to inefficient energy usage and increased electrical/mechanical stress on the system. This was evaluated by analyzing the rate of change of current over time, $`\frac{dI}{dt}`$, where large magnitudes indicate abrupt load changes. Additionally, total energy consumption during the startup phase was estimated using

```math
E = \int V(t)I(t) dt
```

and compared across different ramp-up profiles. The most efficient profile was identified as the one that minimized both peak current and high $`\frac{dI}{dt}`$ regions while achieving the desired steady-state speed within an acceptable time frame.

Since we control our motor via either current (sets torque) or voltage (set speed), by using the data we can combine a mix of both for a smooth efficient current curve. Without the telemetry system to inform us on these values, our on-track performance would be significantly worse.

## Whats Next

Next year, there is still a lot I want to improve on the system. Mainly I want the data to be transferred via LoRa (Long Range radio) instead of depending on cellular. I want to cut the phone out of the required pipeline because it is another point of failure and a unneeded requirement for data collection. Ideally, the car itself both hosts a Bluetooth server for the driver dashboard, in addition to broadcasting the data over the radio for a receiver in the stands to pick up and log. I also want to provide an easier way to download and analyze the data, perhaps integrating into existing analysis tools.

---

Code: [Web App](https://github.com/cpsupermileage/2026-Telemetry-PWA), [Firmware](https://github.com/cpsupermileage/2026-Telemetry-PWA-esp32).