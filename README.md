# Reyan Naveed | Portfolio

The root of this folder is a complete static website. No build step or secret keys are needed.

## Run locally

Extract the ZIP, open a terminal in the folder containing index.html and run the following command.

    python -m http.server 8000 --bind 127.0.0.1

Open http://127.0.0.1:8000/ in a browser. Press Ctrl+C in the terminal to stop. Opening index.html directly may prevent the handwriting demo from loading its model.

## Update the portfolio

* Edit the introduction, degree, contact details, availability and skills in index.html.
* Update the projects array in app.js. Each entry contains its title, filters, tools, repository name and demo function. For each new project, place its WebP thumbnail in images/ and set the cover field to its filename without the extension. Use 840 by 500 pixels on a black background. The homepage sculpture is images/form.webp. The GitHub link helper accepts a repository name under Reyan18 or an owner/repository pair.
* Change fonts and layout in site.css. The font licenses are in fonts/.
* Replace Reyan-Naveed-CV.pdf with the same filename to update both CV buttons.
* This is a snapshot. New GitHub projects will need to be added manually.

## Games

* Flappy Bird RL starts automatically. Switch between Q-learning and SARSA or try manual flight using Space or a tap. The Python training script is provided as training.py.txt. It requires the original environment and agent modules, which were not supplied. The interactive adaptation runs entirely in your browser. Its two learned tables are stored in policies.js. To rebuild those tables, run `node train-browser.cjs` in this folder. The browser trainer uses its own physics, aligned with the state and reward definitions from the project.
* Cinder Courier is a playable adaptation of the original team platformer. The map and movement are based on https://github.com/abdullah14khan6/Coal-Project. The enemies and collision handling are simplified, and the art is new. Use the arrow keys to move, Shift to run, Space to jump, P to pause and R to restart. Select Watch run for a full replay. The GitHub repository includes the team's DOS version.
* Source files for the web games are flight.js, policies.js, courier.js and arcade.js.

## Demo notes

Speech and FlyRank show saved notebook results. The credit example illustrates feature engineering for a fictional record. The browser handwriting demo uses its own model trained on the scikit-learn digits dataset and synthetic examples. It does not use the original PyTorch weights.

Review contact information and repository contents before making your copy public.
