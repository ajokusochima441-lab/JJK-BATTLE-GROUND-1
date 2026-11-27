JJK BATTLE GROUND — 45 CHAPTER STORY CAMPAIGN

HOW TO PLAY
1. Extract this ZIP to a folder.
2. Open the game folder.
3. Double-click index.html to play in your browser.
4. Choose ANIME STORY MODE from the main menu.

STORY CAMPAIGN
This build expands Story Mode into 45 chapter battles, covering the early school incidents, Fearsome Womb, Mahito, Kyoto Goodwill Event, Death Painting, Hidden Inventory, Jujutsu Kaisen 0, Shibuya, Itadori's execution order, the Zenin clan conflict, Culling Game colonies, and a later-story Shinjuku showdown adaptation. Chapters 26–45 adapt later manga events; they are not presented as already-aired anime episodes.

Each chapter automatically chooses the story fighter, opponent, and its own dedicated arena map. All 45 chapter map IDs are distinct. A short animated scene plays before the fight. Winning unlocks the next chapter, more fighters, skills, and arenas. Losing lets you retry the same battle. Story progress is saved in your browser's local storage.

IMPORTANT
- The game uses original stickman-style scenes and gameplay adaptations, not copied anime footage or voice acting.
- Some confrontations are simplified to fit the existing fighting engine.
- Chapters 26–45 are game adaptations of later manga storyline events, not a claim that every event has aired in the anime.
- Your existing browser save may carry forward. Use the campaign replay option after completion to restart from chapter one.

For the Windows desktop wrapper, run the existing npm/electron build steps in package.json on a PC with Node.js installed. The browser version needs no installation.

BUILD A WINDOWS EXE USING GITHUB ACTIONS (NO LOCAL BUILD REQUIRED)
1. Upload the contents of this project folder to the ROOT of your existing GitHub repository. Include the hidden .github folder.
2. Commit the files to the main or master branch.
3. Open the repository's Actions tab.
4. Select "Build JJK BATTLE GROUND for Windows".
5. Click "Run workflow" and wait for the run to finish successfully.
6. Open the completed workflow run and download the artifact named "JJK-BATTLE-GROUND-Windows-EXE". It contains the portable .exe.

The workflow builds on a GitHub-hosted Windows runner. It does not require Node.js or an EXE build on your laptop. The first build may take several minutes while Electron dependencies are downloaded.
