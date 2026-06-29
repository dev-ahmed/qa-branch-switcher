# QA Switcher Test

A minimal standalone Expo app to test the **in-app EAS Update branch switcher**
in isolation, before wiring it into the main Mannar app.

The home screen shows the live `Updates.channel` / runtime version / update ID,
and a button that opens the switcher. Type a branch (channel) name → it overrides
the update channel at runtime, fetches that branch's latest update, and reloads.

## One-time setup (needs `eas login`)

```bash
cd qa-switcher-test

# 1. Log in and link to an EAS project (creates extra.eas.projectId)
npx eas-cli login
npx eas-cli init

# 2. Configure EAS Update (adds updates.url to app.json)
npx eas-cli update:configure
```

> The switcher reads `expoConfig.updates.url`. If you skip step 2 it will show
> "No updates.url found — run `eas update:configure` first".

## Build the test client

Branch switching uses `expo-updates` APIs that **do not work in Expo Go or dev**.
You need a real build:

```bash
pnpm eas:qa:android   # or eas:qa:ios
```

Install the resulting build on a device/emulator.

## Test flow

1. On `main`, run `pnpm eas:qa:publish`. It publishes to a channel named after
   the branch and prints the name to enter (e.g. `main`).
2. Edit the banner text in `App.tsx` (e.g. "feature branch — v2"),
   commit on a new branch, then `pnpm eas:qa:publish` again. It prints e.g.
   `feat-x`.
3. In the app: **Open branch switcher** → type `feat-x` → **Switch & reload**.
   The banner + Update ID change. **Reset to default** returns to the build's
   own channel.

## Notes / gotchas

- `runtimeVersion` is `appVersion` here, so updates only load on a build with the
  same app version, and only JS/asset changes ship (no native changes).
- `disableAntiBrickingMeasures: true` is set in `app.json` — required for the
  runtime override. Fine for this throwaway test app; in the real app it's scoped
  to the `qa` build profile only.

## Files

- `src/qaBranchSwitch.ts` — the override + reload helper.
- `src/BranchSwitcher.tsx` — the modal UI.
- `App.tsx` — info screen + switcher.
- `scripts/qa-publish.sh` — publish current branch to a same-named channel.
