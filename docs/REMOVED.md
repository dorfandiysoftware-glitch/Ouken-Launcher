# Removed from this fork

Screens of the original project's cloud features were deleted: Premium, Plus, Rubies (shop), Friends, Top, Chat/Messages,
Hosting and the server-hosting installer. Their ids remain in `ScreenId` only as "dead" ids; opening one lands on the
main screen (`liveScreen` in `src/state/ui.ts`). Leftover references are being purged module by module.

Stubs that still exist so the tree compiles while the purge continues:

- `src/components/playhub/HostInstall.tsx`, `src/screens/Hosting.tsx`, `src/screens/hosting/api.ts`, `src/components/milli/MilliPack.tsx`
