---
title: See which repeaters yours can hear
description: Use the MeshCore app to make your repeater ask who is in range, then read its list of zero-hop neighbours.
---

A repeater keeps a list of the other repeaters it hears **directly**, with no repeater in between. Those are its
**zero-hop neighbours**. The list tells you which repeaters yours is linked to and how strong each link is.

The list fills up by itself as the repeater hears its neighbours announce themselves, but that can take hours.
This guide makes the repeater ask right away, then shows you the answers in the MeshCore app. It's handy after
you put up a new repeater, move one, or change an antenna.

It takes about five minutes.

## Before you start

You need:

- **A repeater running firmware v1.14 or newer.** Older firmware can't send the request. To update, see
  [Repeater setup](https://oklahomamesh.org/join/repeater-setup/) on the main website.
- **The repeater's admin password.**
- **The MeshCore app on your phone**, with a companion radio that can reach the repeater.

## Step 1: Open the repeater's Neighbours screen

1. Open the MeshCore app and connect to your companion radio.
2. Find the repeater in your contacts and open it.
3. Log in with the repeater's admin password. The **Repeater Admin** screen opens.
4. Choose **Settings** at the bottom of the screen.
5. Scroll down and choose **Neighbours**. Under it is the line "View zero hop neighbours."

## Step 2: Send the discovery request

1. Choose the **three dots** at the top right.
2. Choose **Discover Neighbours**.

The repeater now sends out one short "who can hear me?" message. It isn't passed along by other repeaters, so
only repeaters in direct range get it. Each one that hears it sends a short answer back.

**Wait about a minute.** The answers arrive a few seconds apart, and the repeater accepts them for 60 seconds.
Then choose the **circular arrow** at the top right to load the list again.

## Step 3: Switch to the list

The Neighbours screen opens on a map. Choose **List View** at the bottom right.

Use the list, not the map, to see everything. The map leaves out any neighbour that has no location set, and any
neighbour your companion radio doesn't already know about. The list shows them all.

Each line in the list is one neighbour:

- **Its name**, with the first few characters of its public key underneath.
- **How long ago** your repeater last heard it, such as "Heard 30 seconds ago". The ones that answered your
  request say a minute or so.
- **The SNR** on the right, such as `11.75dB`. That's how clearly your repeater heard it. See the next section.

Neighbours your repeater heard earlier are on the list too, with an older time. If a repeater you expected is
missing, see [If a repeater is missing](#if-a-repeater-is-missing).

## What the SNR tells you

SNR is the signal-to-noise ratio, in dB. A higher number is a better link.

| SNR | What it means |
|---|---|
| Above 0 | A solid link. |
| 0 to about -5 | A working link. Messages get through, with the odd one lost. |
| Below about -5 | A weak link. With our radio settings a signal can't be read below about -7.5, so expect losses. |

Two things to keep in mind:

- **It's one direction only.** The number is how well *your* repeater hears the neighbour. The neighbour may hear
  yours better or worse. To see the other direction, look at your repeater in the neighbour's own list, or ask its
  owner to.
- **It's one moment.** The number comes from a single message. Weather, leaves on the trees and other radio traffic
  all move it by a few dB, so run the request a few times over a day or two before you move an antenna because of it.

## If a repeater is missing

A repeater in range can still be missing from the list. The usual reasons:

| Reason | What to do |
|---|---|
| The question or the answer was lost on the air | Choose **Discover Neighbours** again and wait a minute. |
| The link only works one way | It can hear you but you can't hear it, or the other way round. Nothing to fix from the keyboard; it's an antenna or placement matter. |
| The other repeater has been asked too often | A repeater answers at most 4 of these requests every 2 minutes. Wait a few minutes and try again. |
| The other repeater has repeating turned off, or its adverts turned off | It stays quiet on purpose. |
| The other repeater runs firmware older than v1.10 | It doesn't know how to answer. It still shows up once your repeater hears it announce itself. |

Only repeaters appear on this list. Companions and room servers don't.

Sending the request a few times does no harm, but there's no need to send it over and over. Once or twice is
enough to get a picture.

## Good to know

- **The list is forgotten when the repeater restarts.** After a restart it's empty until the repeater hears its
  neighbours again, or you send another discovery request.
- **You can do all of this with typed commands.** In the app's **Command Line**, or over a USB cable, this sends
  the discovery request:

  ```
  discover.neighbors
  ```

  The repeater answers `OK - Discover sent`. A minute later, this shows the list:

  ```
  neighbors
  ```

  Each line of the answer is one neighbour, written as `key:seconds:snr`. The first part is the start of the
  neighbour's public key, the second is how many seconds ago it was heard, and the third is the SNR multiplied
  by 4. So `a1b2c3d4:42:26` means the repeater `a1b2c3d4` was heard 42 seconds ago at 6.5 dB. This answer only
  has room for the most recent few. The app's **Neighbours** screen can show more.

  If the answer is `-none-`, the list is empty.

## References

- The commands are explained in the official
  [MeshCore command reference](https://docs.meshcore.io/cli_commands/), under Neighbors.
