# session-room
*The Telegram-to-Tap interface layer*

## Core Components
- **Tile Minting Bridge** (sr-02)
  - Converts Telegram messages → zeroclaw 5-tile structure
  - Uses [Hermes-OB1 Personas](../hermes-ob1-core) as tile templates

- **Conductor Logic** (sr-04)
  - Implements confidence thresholds:
    - 0.62+ → "Play the uncertainty" (Creative Band)
    - 0.48-0.61 → "Anchor the rhythm"
    - 0.39- → "MOLT NOW"

## Getting Started
1. Place persona images in /public/tiles:
   - hermes_architect.png
   - hermes_jester.png
   - hermes_navigator.png
2. Run integration tests:
   ```bash
   npx vitest test integration
   ```

## Live Integration
- Telegram → Tiles flow:
  
  ![Tile Minting Flow](https://luciddreamer.ai/docs/tile-flow.png)