// Proxy ke Apps Script sekolah: browser tidak lagi berhubungan langsung dengan Google,
// jadi error routing akun Google di HP multi-akun tidak terjadi.
const EXEC = "https://script.google.com/macros/s/AKfycbx7E_r454kJLgsOVw7WkD1E07-ocgQGURGuGECdSy7rgC1EWFv0SkG9LrhwAYSUPsR1/exec";
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const target = EXEC + url.search;
  const init = { method: context.request.method, redirect: "follow" };
  if (context.request.method === "POST") {
    init.body = await context.request.text();
    init.headers = { "Content-Type": "text/plain;charset=utf-8" };
  }
  const res = await fetch(target, init);
  const body = await res.text();
  return new Response(body, {
    status: 200,
    headers: { "Content-Type": "text/plain;charset=utf-8", "Cache-Control": "no-store" }
  });
}
