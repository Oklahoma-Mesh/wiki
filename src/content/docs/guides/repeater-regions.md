---
title: Set your repeater's regions
description: Use the Repeater Scopes tool to get the region commands for your repeater's location, then copy and paste them into the repeater.
---

A **region** is a named area, such as Tulsa or all of Oklahoma. A message can be sent to a region, and a repeater
only passes that message along if it has been told about the region. This guide gives your repeater the right regions for where it sits.

It takes about ten minutes. You look up the repeater's location in a tool, and the tool gives you three commands to
copy and paste into the repeater.

## Before you start

You need:

- **A repeater running firmware v1.16 or newer.** Older firmware doesn't have the command this guide uses. To
  update, see [Repeater setup](https://oklahomamesh.org/join/repeater-setup/) on the main website.
- **The repeater's admin password.**
- **A way to type commands into the repeater.** Either the MeshCore app on your phone, with a companion radio that
  can reach the repeater, or a USB cable and a computer with Chrome, Edge or Firefox.

## Step 1: Open the Repeater Scopes tool

Open **[Repeater Scopes](https://corescope.oklahomamesh.org/#/tools/region-def)**.

You can also get there from CoreScope's menu: choose **Tools**, then **Repeater Scopes**. That's the tool's name
on screen; the regions it gives you are what this guide is about.

## Step 2: Tell it where the repeater is

Do one of these:

- **Type the address** where the repeater is, such as `123 Main St, Tulsa OK`, and choose **Look up**. If the tool
  lists several matches, choose the right one.
- **Click the map** on the spot where the repeater is.
- **Type the coordinates**, such as `36.15, -95.99`, and choose **Look up**.

A dot appears on the map at that spot. Check that it's in the right place.

A typed address is sent to OpenStreetMap to find it on the map. If you'd rather not send the address, click the
map instead. A nearby street corner is close enough.

![The Repeater Scopes tool after looking up a spot in Tulsa. The commands are in a box on the left, and the map on the right shows the Tulsa region highlighted.](repeater-regions-tool.png)

## Step 3: Find your commands

On the left, under **Type this into your repeater**, is a box with three lines. For a repeater in Tulsa it looks
like this:

```
region def us-south|* us us-ok tul
region allowf *
region save
```

Yours may end in a different code, or more than one. That's expected: a repeater near the edge of a region gets
its neighbour's code as well.

Keep this page open. You'll copy from that box in step 5.

If the tool says **This location is not inside any configured region**, the spot is outside Oklahoma. Check the
dot on the map, and ask on [Discord](https://okme.sh/discord) if it looks right to you.

## Step 4: Open the repeater's command line

Use whichever of these you have.

**With the MeshCore app**

1. Open the MeshCore app and connect to your companion radio.
2. Find the repeater in your contacts and open it.
3. Log in with the repeater's admin password.
4. Open the **Command Line**.

**With a USB cable**

1. Plug the repeater into your computer.
2. Open [flasher.meshcore.io](https://flasher.meshcore.io) in Chrome, Edge or Firefox.
3. Choose **Console**, then pick the repeater from the list the browser shows.

Either way, you end up with a box to type a command in and a place where the repeater's answers appear.

## Step 5: Copy and paste the commands, one line at a time

Send the three lines **one at a time, in order**. After each one, wait for the repeater's answer before sending
the next. Over the mesh an answer can take a few seconds.

1. In the tool, select the **first line** only, the one that starts with `region def`, and copy it.
2. Paste it into the repeater's command line and send it.

   The repeater answers with its list of regions. For the Tulsa example:

   ```
   *^ F
    us-south F
    us F
     us-ok F
      tul F
   ```

   The `^` marks the repeater's home region. It sits on the `*` line unless someone has changed it, and you
   can leave it there.

3. Copy the **second line**, `region allowf *`, paste it and send it. The repeater answers `OK`.
4. Copy the **third line**, `region save`, paste it and send it. The repeater answers `OK`.

:::caution
Don't skip `region save`. The first two lines only last until the repeater restarts. `region save` is what makes
them permanent.
:::

If selecting a single line is fiddly on a phone, you can type the line instead. Type it exactly, including the
`|` and `*` characters and the spaces.

## Step 6: Check that it worked

Send this command:

```
region
```

The repeater answers with its list of regions again, the same list as in Step 5. For the Tulsa example:

```
*^ F
 us-south F
 us F
  us-ok F
   tul F
```

Each code from your first line should be there, with an `F` after it. The `F` means the repeater passes along
messages for that region.

That's it. The repeater keeps these regions when it restarts.

## If something goes wrong

| What you see | What to do |
|---|---|
| The first line gives an error, or no list of regions | The firmware is probably older than v1.16. Update the repeater and try again. |
| `Err - unknown jump` | Part of the first line was lost or mistyped. Copy the whole line again and resend it. |
| `Err - save failed` | Send `region save` again. If it keeps failing, ask on Discord. |
| No answer at all | Over the mesh, the command or its answer may have been lost. Wait a few seconds and send the same line again. Sending a line twice does no harm. |

If you're stuck, ask on [Discord](https://okme.sh/discord) and say what the repeater answered.

## If the repeater already had regions

These commands **add** to what the repeater has. They don't clear out regions that were set earlier.

If the list in step 6 shows a region you don't want any more, remove it and save:

```
region remove oldname
region save
```

Put the region's own name in place of `oldname`. If the repeater answers `Err - not empty`, that region has other
regions under it. Remove those first.

## What the three lines do

- **`region def us-south|* us us-ok tul`** creates the regions and sets how they nest: `tul` is inside `us-ok`,
  which is inside `us`. `us-south` sits beside them, for messages shared with meshes in neighbouring states.
- **`region allowf *`** tells the repeater to keep passing along messages that aren't sent to any region. A new
  repeater already does this, so for most people the line changes nothing.
- **`region save`** stores the regions so they survive a restart.

## The regions

Every repeater in Oklahoma gets `us-south`, `us` and `us-ok`, plus the code for its own part of the state.

| Code | Area |
|---|---|
| `tul` | Tulsa |
| `okc` | Oklahoma City |
| `swo` | North central: Stillwater, Ponca City |
| `mko` | East and northeast: Muskogee, Tahlequah, Grand Lake, Miami |
| `mlc` | Southeast: McAlester, Poteau, Idabel, Hugo |
| `adm` | South central: Ardmore, Ada, Durant |
| `law` | Southwest: Lawton, Duncan, Altus |
| `csm` | West: Clinton, Weatherford, Elk City |
| `end` | Northwest and Panhandle: Enid, Woodward, Guymon |

These nine are the regions for now. If a name or an edge changes later, run the tool again and send the new lines.

## References

- The commands are explained in the official
  [MeshCore command reference](https://docs.meshcore.io/cli_commands/), under Region Management.
- The Repeater Scopes tool was written by our neighbours at [OKI Mesh](https://github.com/OKI-Mesh/CoreScope),
  with thanks for sharing their work.
