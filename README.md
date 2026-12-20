# Waypoint beta website

[Launch Kinetic Ambulance Flow](https://kinetic-ambulance-flow.vercel.app/) · [Open the website](https://richard098789.github.io/Way-Point-Beta-Website/) · [Report an issue](https://github.com/Richard098789/Way-Point-Beta-Website/issues/new/choose)

This repository hosts the public guide to Team Kinetic’s [ambulance simulator](https://github.com/dcsil/Hospital_Coordination). GitHub Pages serves the guide from the root of `main`. Vercel serves the separate Next.js application and its API.

## Try the beta

Choose Driver for a practice route, Dispatch to simulate a pickup, or Hospital to review arrival windows. Without a loaded run, Hospital displays sample vehicles. Use fictional data only. Export your run before leaving because the hosted beta uses in-memory storage.

## Preview this site

From the repository root run `npx serve@14 -l tcp://127.0.0.1:4910` and open http://127.0.0.1:4910/. The site requires no build. Use HTTP to test chapter seeking and English WebVTT captions. To run the app itself, follow the [separate installation guide](https://richard098789.github.io/Way-Point-Beta-Website/setup.html#local).

## Maintenance

- `promo.html` hosts the 55-second promotional video (`media/promo.mp4`, captions in `media/promo.vtt`, poster `media/promo.jpg`). The Watch promo button on the home page links to it.
- `index.html` links to the Vercel app and retains the original promotional tour of the earlier interface.
- `setup.html` contains the chaptered role tutorial and optional local setup. Update chapter times with the recording.
- `workflow.html` and `architecture.html` show the roles, data flows, server memory and optional Neon Postgres.
- `docs.html` covers all three role menus, troubleshooting, API requests and Vercel deployment.
- `contribute.html` links to GitHub Issues, the two YAML forms and repository policies. Replace the pending notice in `#evidence` with direct links to the external issue, team reply and resolution or deferral once available.

The current walkthrough was recorded from [source revision b1473f0](https://github.com/dcsil/Hospital_Coordination/tree/b1473f0c1d2c2d9bdcf7aa3536ba945da27f06c0/ambulance-flow) running locally, with synthetic cases and a terminal walkthrough. The tutorial and original promotion use Kokoro narration (af_heart). The Toronto illustration was AI-generated. Local fonts and icons include their licenses in `assets/`.

Before publishing, check the launch link, role labels, setup commands, health response, media and GitHub forms. Keep `.nojekyll` at the repository root.
