// Resposta automática a comentários no YouTube (Supabase Edge Function, opcional).
// Requisitos: tabelas app_kv, yt_oauth e comment_replies; segredos YT_CLIENT_ID e YT_CLIENT_SECRET;
// uma linha em app_kv com k = 'responder_token' e um valor aleatório; verify_jwt desligado.
// 1) Abra ?acao=autorizar com a conta do canal. 2) Agende um POST em ?acao=responder com o cabeçalho x-responder-token.
// O fluxo de autorização nunca foi concluído no projeto antigo: teste antes de confiar.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const CHANNEL_ID = "UC7pc3jw9cnRQ31F248eeAHw";
const SELF = Deno.env.get("SUPABASE_URL")! + "/functions/v1/youtube-comentarios";
const SCOPE = "https://www.googleapis.com/auth/youtube.force-ssl";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const CID = () => Deno.env.get("YT_CLIENT_ID") ?? "";
const CSECRET = () => Deno.env.get("YT_CLIENT_SECRET") ?? "";

function page(title: string, msg: string, status = 200) {
  return new Response(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>${title}</title><body style="font-family:system-ui;padding:24px;max-width:520px;margin:auto"><h2>${title}</h2><p>${msg}</p></body>`, { status, headers: { "content-type": "text/html; charset=utf-8" } });
}

async function kv(k: string) {
  const { data } = await db.from("app_kv").select("v").eq("k", k).maybeSingle();
  return data?.v as string | undefined;
}

async function accessToken(): Promise<string> {
  const { data } = await db.from("yt_oauth").select("refresh_token").eq("id", 1).maybeSingle();
  if (!data?.refresh_token) throw new Error("canal ainda não autorizado");
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: CID(), client_secret: CSECRET(), refresh_token: data.refresh_token, grant_type: "refresh_token" }) });
  const j = await r.json();
  if (!j.access_token) throw new Error("falha ao renovar token: " + (j.error ?? r.status));
  return j.access_token;
}

Deno.serve(async (req) => {
  const url = new URL(req.url);
  const acao = url.searchParams.get("acao");
  const code = url.searchParams.get("code");

  // 1) iniciar autorização
  if (acao === "autorizar") {
    if (!CID() || !CSECRET()) return page("Falta configurar", "Os segredos YT_CLIENT_ID e YT_CLIENT_SECRET ainda não foram cadastrados no Supabase.", 500);
    const state = crypto.randomUUID();
    await db.from("app_kv").upsert({ k: "oauth_state", v: state, updated_at: new Date().toISOString() });
    const g = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    g.search = new URLSearchParams({ client_id: CID(), redirect_uri: SELF, response_type: "code", scope: SCOPE, access_type: "offline", prompt: "consent", state }).toString();
    return Response.redirect(g.toString(), 302);
  }

  // 2) retorno do Google
  if (code) {
    const state = url.searchParams.get("state");
    if (!state || state !== (await kv("oauth_state"))) return page("Link expirado", "Abra de novo o link de autorização.", 400);
    const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ code, client_id: CID(), client_secret: CSECRET(), redirect_uri: SELF, grant_type: "authorization_code" }) });
    const t = await r.json();
    if (!t.refresh_token) return page("Não deu certo", "O Google não devolveu a permissão permanente (" + (t.error ?? "sem refresh token") + "). Tente de novo.", 400);
    const c = await (await fetch("https://www.googleapis.com/youtube/v3/channels?part=id&mine=true", { headers: { authorization: "Bearer " + t.access_token } })).json();
    const ids: string[] = (c.items ?? []).map((i: { id: string }) => i.id);
    if (!ids.includes(CHANNEL_ID)) return page("Conta errada", "Essa conta não é a do canal @footballmythostv. Abra o link de novo e escolha a conta do canal.", 403);
    await db.from("yt_oauth").upsert({ id: 1, refresh_token: t.refresh_token, channel_id: CHANNEL_ID, updated_at: new Date().toISOString() });
    await db.from("app_kv").delete().eq("k", "oauth_state");
    return page("Pronto ✅", "O canal @footballmythostv está autorizado. As respostas aos comentários agora são enviadas automaticamente. Pode fechar esta aba.");
  }

  // 3) enviar respostas em rascunho (chamado pelo agendador)
  if (acao === "responder") {
    if (req.headers.get("x-responder-token") !== (await kv("responder_token"))) return new Response("forbidden", { status: 403 });
    let token: string;
    try { token = await accessToken(); } catch (e) { return Response.json({ ok: false, erro: String(e) }); }
    const { data: rows } = await db.from("comment_replies").select("id, comment_id, reply_text").eq("platform", "youtube").eq("status", "rascunho").not("reply_text", "is", null).limit(20);
    const out: unknown[] = [];
    for (const r of rows ?? []) {
      const res = await fetch("https://www.googleapis.com/youtube/v3/comments?part=snippet", { method: "POST", headers: { authorization: "Bearer " + token, "content-type": "application/json" }, body: JSON.stringify({ snippet: { parentId: r.comment_id, textOriginal: r.reply_text } }) });
      const j = await res.json();
      if (res.ok) {
        await db.from("comment_replies").update({ status: "respondido", replied_at: new Date().toISOString(), notes: "enviado automaticamente (reply id " + j.id + ")" }).eq("id", r.id);
        out.push({ id: r.id, ok: true });
      } else {
        await db.from("comment_replies").update({ status: "erro", notes: "erro ao enviar: " + (j.error?.message ?? res.status) }).eq("id", r.id);
        out.push({ id: r.id, ok: false });
      }
    }
    return Response.json({ ok: true, enviados: out });
  }

  return page("Football Mythos", "Nada a fazer aqui.", 404);
});
