---
title: "Translation Editor"
description: "A Godot editor plugin that adds a spreadsheet inside the editor to edit a game's translations, without ever leaving Godot. Personal project, solo."
gametype: "Plugin"
order: 6
engine: "Godot C#"
category: "prototypes"
heroImage: "/TranslationEditorHero.png"
heroVideoFile: "/videos/translation-editor-demo.mp4"
role: "Tools Programmer"
teamSize: "Solo project"
duration: "1.5 weeks"
# Game page sections (see content.config.ts). Empty = section not shown.
features:
  - title: "Edit translations and see them in game"
    text: "Edit a translation in the TranslationEditor tab, press Ctrl+S, and the new text shows up in game."
    file: "/videos/translation-editor-demo.mp4"
    label: "Editor footage"
  - title: "Move around the spreadsheet"
    text: "Jump from cell to cell and scroll through every key, even long multi-line texts."
    file: "/videos/translation-editor-navigation.mp4"
    label: "Editor footage"
  - title: "Responsive layout"
    text: "Resize the editor panels and the spreadsheet adapts to the space it has."
    file: "/videos/translation-editor-responsive.mp4"
    label: "Editor footage"
code: []
skills: []
---

A personal side project I built while working on a school game. In Godot, translations live in a CSV file, so every text change meant leaving the engine, editing the file by hand and coming back. I made a plugin to do all of it without leaving the editor.

- Custom main tab in the Godot editor, next to 2D, 3D, Script and AssetLib

- Spreadsheet view: one key column, one column per language

- CSV writer and reader handling commas, quotes and line breaks inside cells

- Save with Ctrl+S, then automatic reimport so the game always uses the latest texts
