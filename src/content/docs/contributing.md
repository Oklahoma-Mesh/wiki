---
title: Add or edit a page
description: How to fix a mistake or write a new page on the Oklahoma Mesh wiki, using only your web browser.
---

Anyone can suggest a change to this wiki. You need a free [GitHub](https://github.com/signup) account and a web
browser. You don't need to install anything.

Each change is looked over by another member before it goes live. That's only to catch slips and keep spam out.

**No GitHub account?** Post what you'd like added or fixed in [Discord](https://okme.sh/discord) and someone will
put it in for you.

## Fix or add to a page

1. Open the page you want to change.
2. Scroll to the bottom and choose **Edit page**. GitHub opens with the page's text.
3. If GitHub says you need to **fork this repository**, choose the green button. A fork is your own copy to make
   the change in.
4. Make your change in the text box. The **Preview** tab shows how it will look.
5. Choose **Commit changes...**, and write a few words about what you changed.
6. Choose **Propose changes**, then **Create pull request** on the next two screens.

That's it. A pull request is a suggested change waiting for someone to look at it. You'll get an email from GitHub
when it's accepted, and the page updates a few minutes later.

## Write a new page

1. Open the [guides folder](https://github.com/Oklahoma-Mesh/wiki/tree/main/src/content/docs/guides) on GitHub.
2. Choose **Add file**, then **Create new file**.
3. Name the file in lowercase with dashes and `.md` on the end, like `solar-repeater-build.md`. The name becomes
   the page's web address.
4. Start the file with a title and a one-sentence description, between two lines of three dashes:

   ```md
   ---
   title: Solar repeater build
   description: The parts and steps for a small solar-powered repeater.
   ---

   Your page starts here.
   ```

5. Write the page below that, then commit and create a pull request as in steps 5 and 6 above.

The new page appears in the menu by itself.

## Writing the text

Pages are written in Markdown, which is plain text with a few symbols for formatting.

| To get | Type |
|---|---|
| A section heading | `## Heading` |
| **Bold** text | `**Bold**` |
| A link | `[the words to show](https://example.com)` |
| A bullet point | `- A bullet point` |
| A numbered step | `1. A numbered step` |
| A short command inside a sentence | `` `set repeat off` `` |

Put a command that people will copy on its own lines, between two lines of three backticks. It gets a copy button:

````md
```
set repeat off
```
````

## Pictures

Pictures go in the same folder as the page. On GitHub, open the folder, choose **Add file**, then **Upload files**.
Then show the picture in your page with its file name and a few words describing it:

```md
![The repeater mounted on the mast](solar-repeater-mast.jpg)
```

Please keep pictures under about 1 MB, and check that a photo doesn't show anything you'd rather keep private,
such as a house number or a password.

## A few things to keep in mind

- **Write for someone new.** Spell out each step, and say what the reader should see when it has worked.
- **Say where facts come from.** If a setting or command comes from the MeshCore docs or another guide, link to it.
- **Don't include private details**: passwords, keys, home addresses, or someone else's contact information.
- **Sharing.** The text and pictures on this wiki are shared under the
  [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/) licence. By adding
  to the wiki you agree to share your contribution the same way.
