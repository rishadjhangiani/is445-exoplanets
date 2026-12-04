---
layout: page
title: How we find planets beyond our solar system
name: How we find planets beyond our solar system
image: "https://assets.science.nasa.gov/dynamicimage/assets/science/missions/webb/science/2026/06/STScI-01KTQRQV4XDP5XZRVJT8KB2MFA.jpg?fit=clip&h=2000&w=2000"
tools: [Python, Jekyll, Vega-Lite]
description: An interactive look at how discovery methods shape the exoplanet catalog.
custom_js: [vega.min, vega-lite.min, vega-embed.min, justcharts]
---

# How we find planets beyond our solar system

<p class="byline">Risha Jhangiani · IS 445</p>

<p class="lede">The planets we know about depend in part on what our telescopes can detect. Compare two of the most common ways astronomers find planets and see which worlds each method brings into view.</p>

A planet outside our solar system is called an exoplanet. Some are found when they pass in front of their star and briefly dim its light. That is the **transit** method. Another method, **radial velocity**, looks for changes in a star’s light as a planet’s gravity pulls it back and forth. Each method measures a different signal, so it can bring different kinds of planets into view.

## Compare the planets each method found

Choose a discovery method above the chart, then hover or tap a dot to inspect a planet. The horizontal axis shows how many days the planet takes to orbit its star. The vertical axis shows its radius compared with Earth’s. Equal distances along either axis represent equal multiples, which makes room for worlds with very different sizes and orbit lengths.

<figure>
<div class="chart" data-spec="{{ '/assets/planets.json' | relative_url }}"></div>
<figcaption>Each point represents one confirmed planet with a positive radius and orbital period in the November 17, 2026 snapshot. 6,055 of 6,470 planets are eligible to plot. Some radii are estimates. Source: <a href="https://exoplanetarchive.ipac.caltech.edu/docs/API_PS_columns.html">NASA Exoplanet Archive</a>.</figcaption>
</figure>

Among planets with both measurements, the middle transit discovery has a radius of **2.46 Earth radii** and the middle orbital period is **about 8 days**. For radial velocity, the corresponding values are **12.6 Earth radii** and **about 312 days**. Shorter orbits can produce more repeat transits during a survey. The catalog includes what observers could detect and confirm, so these differences alone cannot tell us how common each kind of planet is across the galaxy.

## How much does each method contribute?

Transit accounts for 4,799 of the 6,470 confirmed planets in the snapshot, about 74%. A few methods contribute only a handful of discoveries. The count below includes planets even when they lack the measurements required for the scatterplot.

<figure>
<div class="chart" data-spec="{{ '/assets/methods.json' | relative_url }}"></div>
<figcaption>Original chart by Risha Jhangiani using the NASA Exoplanet Archive snapshot. See <a href="{{ site.github.repository_url }}/blob/{{ site.github.source.branch | default: 'main' }}/analysis.ipynb">analysis notebook and chart code</a>.</figcaption>
</figure>

## How did discoveries change over time?

Total discoveries varied widely by year. The peaks show how discoveries entered the catalog in waves. Survey schedules, follow-up observations, and announcements can all affect when planets are counted. The last year covers only the period through the November snapshot.

<figure>
<div class="chart" data-spec="{{ '/assets/years.json' | relative_url }}"></div>
<figcaption>Original chart by Risha Jhangiani using the NASA Exoplanet Archive snapshot. See <a href="{{ site.github.repository_url }}/blob/{{ site.github.source.branch | default: 'main' }}/analysis.ipynb">analysis notebook and chart code</a>.</figcaption>
</figure>

## Sources

- [NASA Exoplanet Archive Planetary Systems Composite Parameters](https://exoplanetarchive.ipac.caltech.edu/docs/pscp_calc.html), exported November 17, 2026. The linked CSV retains the five fields used here.
- [NASA Exoplanet Archive’s transit resources](https://exoplanetarchive.ipac.caltech.edu/docs/transit.html) and [NASA’s guide to finding exoplanets](https://science.nasa.gov/exoplanets/how-we-find-and-characterize/).

<div class="links">
{% include elements/button.html link="https://rishadjhangiani.github.io/is445-exoplanets/assets/exoplanets-nov-17-2026.csv" text="The Data" %}
{% include elements/button.html link="https://github.com/rishadjhangiani/is445-exoplanets/blob/main/analysis.ipynb" text="The Analysis" %}
</div>
