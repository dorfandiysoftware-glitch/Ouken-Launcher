// Ouken: no hosting API. The catalogue's CurseForge search used to go through the original project's proxy;
// until this fork has its own CurseForge key it returns nothing.
export const host = {
  async searchCurse(_q: { type: string; query?: string; version?: string; offset?: number }) {
    return { hits: [] as unknown[], hasMore: false, nextOffset: null as number | null, enabled: false }
  },
}
