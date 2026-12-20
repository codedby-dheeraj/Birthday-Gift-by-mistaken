# Customization Guide

Make the experience your own.

This guide explains how to personalize the birthday experience, from changing the messages and scrapbook letter to adjusting the visual appearance, animations, and background music.

You don't need to understand the entire codebase to make simple changes. Most of the customizable content is clearly marked inside the source files.

---

## Table of Contents

1. Before You Begin
2. Editing the Scrapbook Letter
3. Changing the Birthday Introduction
4. Editing Other Text and Captions
5. Customizing the Appearance
6. Background Music
7. Understanding the Animations
8. Adding Your Own Artwork and Images
9. Previewing Your Changes
10. A Few Things to Keep in Mind

---

## 1. Before You Begin

You'll need a code editor to customize the project. [Visual Studio Code](https://code.visualstudio.com/) is recommended.

Open the project folder in VS Code. Your main files are:

| File | Purpose |
|---|---|
| `index.html` | Main page structure and content elements |
| `style.css` | Colors, typography, layouts, textures, and visual styling |
| `script.js` | Messages, scrapbook content, animations, interactions, and functionality |
| `music/` | Background audio files, you can edit that yourself just add song file and then name it same as the old one|

**A quick tip:** Use `Ctrl + F` to search for specific text or keywords inside a file. This is often the easiest way to find the exact section you want to edit.

---

## 2. Editing the Scrapbook Letter

The scrapbook letter is one of the main parts of this experience.

To customize it:

1. Open `script.js`.
2. Look near the very beginning of the file.
3. Find the large comment describing the scrapbook section.
4. Below that comment, you'll find the scrapbook content and its editable text.

The section is intentionally grouped together to make personalization easier.

### What can you change?

- The main letter.
- Individual scrapbook page messages.
- Short captions and notes.
- Personal memories and references.
- Closing messages.
- The final footer text at the end of the scrapbook.

**Editing the footer**

Scroll to the end of the scrapbook content section. The footer is included there, so you can change its wording just like the other scrapbook messages.

You can replace the original text with your own without changing the animation logic.

**Important:** Keep the existing quotation marks, commas, brackets, and other JavaScript syntax intact. Only replace the text between the quotation marks unless you understand the surrounding code.

---

## 3. Changing the Birthday Introduction

Want to change the first message that appears when the experience starts?

You can find it directly in `script.js`.

1. Open `script.js`.
2. Press `Ctrl + F`.
3. Search for:

   `Happy Birthday`

4. Find the matching text used in the opening animation.
5. Replace it with your preferred greeting.

You can use a different birthday wish, a person's name, or a completely different opening message.

**Note:** If the same phrase appears more than once, check the surrounding code before editing. Make sure you're changing the text used by the opening animation rather than another message elsewhere in the project.

---

## 4. Editing Other Text and Captions

Most of the experience's written content is managed through `script.js`.

You can search for existing phrases using `Ctrl + F`, then replace the text with your own.

Some examples of things you might want to personalize:

- Opening messages.
- Short captions between scenes.
- Scrapbook page headings.
- Personal notes.
- Closing messages.
- Final quotes.

### A few writing suggestions

- Keep short captions relatively short so they fit their original layout.
- Avoid making replacement messages significantly longer without checking the result.
- Preview the text on both desktop and mobile screens.
- Preserve special characters and punctuation where they are part of the intended design.

If you change a message and it no longer fits, you may need to adjust its styling in `style.css`.

---

## 5. Customizing the Appearance

Open `style.css` to change the visual appearance of the experience.

This file controls the presentation of the pages, scrapbook, decorative elements, and transitions.

### Things you can customize

**Colors**

Look for CSS color properties such as:

- `background`
- `background-color`
- `color`
- `border-color`

These can be adjusted to create a different color palette.

**Typography**

The project uses custom font families, including:

- Caveat
- Cormorant Garamond
- Kalam
- Patrick Hand
- Pixelify Sans
- Press Start 2P

You can change font assignments by editing the relevant `font-family` properties.

**Layout and spacing**

Look for properties such as:

- `width`
- `height`
- `padding`
- `margin`
- `gap`
- `position`

These control how elements are positioned and spaced.

**Scrapbook appearance**

You can experiment with paper colors, shadows, borders, page spacing, and decorative styling to give the scrapbook a different look.

**A word of caution:** Some CSS properties are connected to animation timing, positioning, or responsive layouts. Avoid changing them randomly if you're unsure what they control.

---

## 6. Background Music

If you want to use a different background track, check the audio configuration in `script.js`.

The music functionality handles playback, looping, volume, and the playback toggle.

To use your own track:

1. Place your audio file inside the `music/` folder.
2. Find the audio source or music path in `script.js`.
3. Update the path to match your new file.

For example:

`music/your-song.mp3`

Make sure the filename and extension match exactly.

### Music recommendations

- Use MP3 or another browser-supported audio format.
- Keep the audio file reasonably small.
- Choose music you have permission to use.
- Remember that browsers generally require a user interaction before allowing audio playback.

Avoid removing the existing playback logic if you only want to replace the song.

---

## 7. Understanding the Animations

The animated scenes and interactive elements are handled primarily through `script.js`.

These include:

- The pixel-art birthday introduction.
- Animated reveal sequences.
- Fireworks.
- Envelope transitions.
- Scrapbook navigation.
- Closing animations.
- Keyboard and interaction controls.

You can explore these sections to understand how the experience works.

However, if your goal is simply to personalize the birthday experience, you generally don't need to modify the animation logic.

**Recommended approach:** Change the text and styling first. Only modify animation functions if you specifically want to change how something moves, appears, or behaves.

---

## 8. Adding Your Own Artwork and Images

You can personalize the experience with your own artwork and visual assets.

Before adding an image:

1. Place it inside an appropriately named project folder.
2. Use a simple filename without unnecessary spaces.
3. Update the corresponding image reference in the source code.
4. Check that the image loads correctly on GitHub Pages.

For example:

`images/my-decoration.png`

Keep in mind that replacing an image may require adjusting its dimensions or positioning in `style.css`.

If you add third-party images, illustrations, or other resources, make sure you have permission to use them and update the credits where necessary.

---

## 9. Previewing Your Changes

Always preview the project before publishing your modifications.

### Running locally

You can use the Live Server extension in VS Code:

1. Open the project folder.
2. Install the Live Server extension if you haven't already.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

Your browser will open a local version of the experience.

Test the following:

- Opening animation.
- Text placement and readability.
- Scrapbook page navigation.
- Fireworks and transitions.
- Background music.
- Closing scene.
- Mobile layout.

Once everything works as expected, commit and push your changes to GitHub.

---

## 10. A Few Things to Keep in Mind

Before making changes, consider these simple guidelines:

- Keep a backup of the original files before experimenting.
- Don't delete JavaScript functions just because they look unfamiliar.
- Preserve existing HTML element IDs and class names unless you know what depends on them.
- Keep CSS and JavaScript file references intact in `index.html`.
- Don't rename asset files without updating their references.
- Test the complete experience after making changes, not just the section you edited.
- Make sure any music, fonts, images, and other third-party resources are properly licensed.

### Final Note

You don't need to rebuild the experience to make it personal.

Start with the messages, captions, colors, and music. Those small changes can make the entire experience feel completely different.

Have fun making it your own!
