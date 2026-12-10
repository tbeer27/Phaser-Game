# RHS Computing · Phaser Coding Lab

Year 12 · Challenge 001 · Collect the coin

## Start
1. Create your own repository from the school template (choose Private if permitted).
2. In your repository, choose **Code → Codespaces → Create codespace on main**.
3. Wait for the game preview on port 8000. If it does not open, select **Ports → 8000 → Open in Browser**. If the server is not running, enter `npm run dev` in the terminal.
4. Open `src/game.js`. Save edits and refresh the game preview to test them.

Phaser 3.90.0 is installed by npm when the environment is created. No separate IDE account or CDN is needed at runtime. Keep the forwarded port private. Stop the Codespace when finished to conserve your allowance.

## Scenario
Move the blue player left and right to collect the yellow coin. The starter moves the player and relocates the coin; the score does not increase yet.

## Requirements
- [ ] Run the starter and move the player.
- [ ] Increase the score by one each time the player collects a coin.
- [ ] Update the score displayed on screen.
- [ ] Change the speed and test the player stays inside the screen.

## Hint
In the collision block in `update()`, change the `score` variable and then use `scoreText.setText(...)` to show the new score.

## Testing
| Test | Expected result | Actual result |
|---|---|---|
| Start game | Score 0 | |
| Collect first coin | Score 1 | |
| Collect second coin | Score 2 | |
| Hold left or right | Player remains inside game | |

`npm test` checks starter movement, coin relocation and boundaries using a simulated Phaser scene. It does not verify the scoring task or a real browser. Record one error you made during development and how you fixed it.

## Save your progress
In VS Code Source Control, review your changes, write a meaningful commit message, commit and sync/push to your own repository. Stop the Codespace when finished. Do not commit personal details, passwords or access tokens.

## Teacher setup (once)
Create a small repository named `phaser-starter` in the school GitHub account. Upload all files including `.devcontainer` and `.gitignore` to its root, then enable **Template repository** under repository Settings. Test a student copy on the school network. The project requires Node 22 and a private forwarded port 8000. Local use: `npm install`, then `npm run dev`, then open http://localhost:8000.

