---
layout: page.njk
title: Privacy policy, RepOff
heading: Privacy policy
description: What RepOff keeps on your phone, and the one thing that leaves it.
permalink: /privacy/
---
Last updated 26 December 2026. This describes RepOff for iPhone. We'll add the Android version here before it comes out.

RepOff has no accounts, no ads and no server of its own. Your alarms and your video stay on your phone. One thing does leave it: a small usage report that goes to Google, described below.

## The camera

RepOff uses the front camera to count your push-ups and squats. The video is read on your phone while you exercise. It isn't saved, and it isn't sent to us or to anyone else.

## What stays on your phone

- Your alarms and settings
- The name, age and gender you enter during setup
- Your exercise history and stats
- A short log of when alarms rang, used to find faults

We can't see any of it. It may be part of your iPhone's own backup, if you have that turned on. Deleting RepOff deletes it from your phone.

## What goes to Google

RepOff counts reps with MediaPipe, a library made by Google. MediaPipe sends Google reports about how it's running, and it has no setting to turn them off. We ran the same library in a test app and looked inside the reports. This is everything we found. Google doesn't publish the format, so we worked out what the numbers mean ourselves:

- **The app:** RepOff's app ID (com.mehedikhan72.repoff) and version
- **The software:** your iOS version and the MediaPipe version
- **The job:** that it was tracking a body in live video
- **The time:** when the report was made, how long MediaPipe took to start, and how long it ran
- **The speed:** how many camera frames it processed, how many it dropped, and its average and slowest time per frame

We found **no** video, pictures, body positions, rep counts, name, age, gender, alarms, or anything that identifies you or your phone. As with any internet connection, Google does see your IP address.

A report is about 300 bytes, the size of a couple of sentences. One is sent when the camera stops, and sometimes one more while it's running. That only happens when your phone is online. RepOff works without a connection.

The reports go to Google, not to us, and we can't see them. Google's own description is in its [MediaPipe privacy notice](https://developers.google.com/edge/mediapipe/solutions/privacy). If a new version of MediaPipe changes what is sent, we'll update this page.

## Permissions

- **Camera:** to count your reps.
- **Alarms and notifications:** to ring, and to tell you about your alarms and timers.

You can change these at any time in your iPhone's Settings.

## If you email us

We get your address and whatever you write, and use them only to answer you. Ask, and we'll delete the conversation.

## This website

It has no cookies and no analytics. The company that hosts it may keep ordinary server logs, which include IP addresses.

## Changes and questions

If this policy changes, the new version will be on this page with a new date. Questions go to [{{ site.email }}](mailto:{{ site.email }}).
