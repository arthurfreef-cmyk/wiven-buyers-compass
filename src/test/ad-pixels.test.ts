import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("Permissão de rastreamento de anúncios", () => {
  beforeEach(() => { vi.resetModules(); localStorage.clear(); });
  afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });
  it("permite publicidade no Brasil após confirmar o endereço", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, text: async () => `h=${location.hostname}\nloc=BR\n` }));
    const { canTrack } = await import("../lib/consent");
    expect(await canTrack("advertising")).toBe(true);
  });
  it("bloqueia publicidade em região que exige consentimento", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, text: async () => `h=${location.hostname}\nloc=PT\n` }));
    const { canTrack } = await import("../lib/consent");
    expect(await canTrack("advertising")).toBe(false);
  });
  it("bloqueia publicidade se a localização falhar", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const { canTrack } = await import("../lib/consent");
    expect(await canTrack("advertising")).toBe(false);
  });
  it("aceitar análise não autoriza publicidade", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, text: async () => `h=${location.hostname}\nloc=PT\n` }));
    const { saveChoices, canTrack } = await import("../lib/consent");
    saveChoices({ analytics: "granted" });
    expect(await canTrack("advertising")).toBe(false);
  });
  it("recusar publicidade bloqueia mesmo fora das regiões restritas", async () => {
    const { saveChoices, canTrack } = await import("../lib/consent");
    saveChoices({ advertising: "denied" });
    expect(await canTrack("advertising")).toBe(false);
  });
});