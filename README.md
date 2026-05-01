# Tic Tac Toe

A modern Tic Tac Toe game with a polished UI, sound effects, and an optional AI opponent.

## Important note

This repository has two `index.html` files:

- `index.html` at the repository root is a **redirect page**.
- `PRODIGY_WD_03/index.html` is the **actual game** page.

If you open the repo root in your browser or use Live Server from the root, the root `index.html` will automatically redirect to the game.

## Features

- 2-player local mode
- 1-player vs AI mode
- Choose to play as `X` or `O`
- Easy and hard AI difficulty
- Sound toggle for move and result effects
- Scoreboard for X wins, O wins, and draws
- Restart button and clean game board
- `Ask ChatGPT` button opens ChatGPT for help and tips

## How to run

1. Open the repository root `index.html` in your browser, or use Live Server from the repo root.
2. The page will redirect to `PRODIGY_WD_03/index.html` where the game is loaded.
3. Use the mode selector to choose `2 Player` or `1 Player vs AI`.
4. Pick your symbol and AI difficulty.
5. Click any empty cell to place your mark.

## Controls

- `Game Mode`: Switch between human vs human and human vs AI.
- `You Play As`: Choose whether you want to be `X` or `O`.
- `AI Difficulty`: Set the AI to `Easy` or `Hard`.
- `Sound`: Mute or unmute game audio.
- `Restart`: Reset the board and continue the current match.

## Notes

- In `Hard` mode, the AI looks for winning moves, blocks your winning moves, and prefers the center and corner squares.
- Scores persist until the page is refreshed.

## Files

- `PRODIGY_WD_03/file.html` — redirect page at the repo root
- `PRODIGY_WD_03/index.html` — game interface and controls
- `PRODIGY_WD_03/style.css` — styling and layout
- `PRODIGY_WD_03/script.js` — game logic, AI, and sound effects
