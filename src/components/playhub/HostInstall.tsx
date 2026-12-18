// Ouken: the original project's paid server hosting does not exist here. This stub only keeps the types
// that the catalogue still imports; nothing ever opens it (see docs/REMOVED.md).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type HostTarget = { kind: string; title?: string; [k: string]: any }

export function HostInstall(_props: { target: HostTarget; serverId?: string; onClose: () => void; onDone?: () => void }) {
  return null
}
