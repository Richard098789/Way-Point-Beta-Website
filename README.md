# Waypoint beta website

[Open the beta website](https://richard098789.github.io/Way-Point-Beta-Website/) for the [Team Kinetic ambulance simulator](https://github.com/dcsil/Hospital_Coordination). The application calls its workspace Kinetic Ambulance Flow. This site uses the public product name Waypoint.

## Preview

From this folder, run `npx serve@14 -l tcp://127.0.0.1:4910` and open http://127.0.0.1:4910/. Pick a different port if it is already in use. No frontend build step or API keys are required. Use a local HTTP server to test video seeking and caption tracks.

The simulator runs separately on port 5173. See the [setup guide](https://richard098789.github.io/Way-Point-Beta-Website/setup.html) for installation and local database initialization.

## Files

- `index.html` contains the introduction and 88-second product tour.
- `setup.html` includes the narrated installation and first-use tutorial, plus copyable commands.
- `workflow.html` and `architecture.html` contain original responsive diagrams.
- `docs.html` contains the feature guide, troubleshooting, local deployment and API reference.
- `contribute.html` links to the feedback forms in `.github/ISSUE_TEMPLATE/` and the two repository policies.
- `assets/` holds the shared styles, navigation, icons, illustration and local font files. Font and icon licenses are included there.
- `media/` holds H.264/AAC videos, poster images and English WebVTT captions.

## Release checks

1. Confirm the setup and videos match the application revision intended for release. This version was verified against [3066f08](https://github.com/dcsil/Hospital_Coordination/tree/3066f0864947711c70931dd7aed5b3586f2eed04/ambulance-flow).
2. Review the contribution policy, conduct policy and GitHub forms. The forms target this website repository and appear on GitHub once the files reach its default branch.
3. For GitHub Pages use branch `main` and folder `/(root)`. The site uses relative asset paths and includes `.nojekyll`.
4. After a real external report, replace the pending paragraph in `contribute.html#evidence` with permanent links to the issue, team comment and resolution or deferral. Verify all three links signed out.
5. Check captions, video seeking, mobile navigation, the copy buttons and the published feedback links.

## Media

The videos show the application running locally with synthetic cases. The tutorial also displays the commands and output from a clean installation. Narration uses Kokoro with the af_heart voice. The Toronto illustration is AI-generated. All media is served locally by the site.
