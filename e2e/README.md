# Maestro e2e tests

## Pre-requisites

- Install Maestro: https://maestro.mobile.dev/getting-started/installing-maestro
- iOS Simulator with the Gerege Guild app installed (built via `eas build` or `expo run:ios`).
- Backend reachable at `EXPO_PUBLIC_API_URL` with seeded POIs (the test expects one at lat 47.2, lng 102.8).
- A test user account `caravan` / `pw`.

## Run

```
maestro test e2e/checkin.flow.yaml
```

## Flows

- `checkin.flow.yaml` — smoke test that exercises login → location grant → mock GPS → POI tap → claim → celebration.

## CI

Not yet wired. Future work: GitHub Actions matrix with iOS simulator + maestro cloud.
