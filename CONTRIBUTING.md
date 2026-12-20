# Contributing to Waypoint

Try the [hosted beta](https://kinetic-ambulance-flow.vercel.app/) or follow the [local installation guide](https://richard098789.github.io/Way-Point-Beta-Website/setup.html#local). Use this repository for beta feedback and changes to the website. The simulator lives in [Hospital_Coordination](https://github.com/dcsil/Hospital_Coordination).

## File feedback

Search [existing issues](https://github.com/Richard098789/Way-Point-Beta-Website/issues), then use the [bug report](https://github.com/Richard098789/Way-Point-Beta-Website/issues/new?template=bug_report.yml) or [feature request](https://github.com/Richard098789/Way-Point-Beta-Website/issues/new?template=feature_request.yml). Use fictional cases only. Redact names, location histories and secrets. Name the affected role (Driver, Dispatch or Hospital), the view and whether you tested on Vercel or locally. Include steps and expected results for bugs, or the user need and acceptance criteria for suggestions. For Hospital reports, mention whether you saw sample vehicles or a simulation you started.

Team Kinetic acknowledges new reports within **2 business days** and completes initial triage within **5 business days** of filing. Triage covers reproduction, priority and the next action. A fix may take longer. We record the decision and its reasons on the issue. Include the fix link or explain what would trigger reconsideration of a deferral.

## Propose a change

1. Agree on the scope in an issue. Fork the correct repository and create a branch.
2. Keep the pull request focused. For this site, edit the HTML and shared assets directly. Preview with `npx serve@14 -l tcp://127.0.0.1:4910` and open http://127.0.0.1:4910/.
3. Check links, narrow screens, keyboard use, both video players and English captions. For simulator work, run `npm test` and `npm run typecheck` in [ambulance-flow](https://github.com/dcsil/Hospital_Coordination/tree/main/ambulance-flow) after installing the dependencies.
4. Open a pull request linking the original issue. Include test results and any limitations. Request maintainer review and respond to feedback before merging.

Follow the [code of conduct](CODE_OF_CONDUCT.md) in all interactions.
