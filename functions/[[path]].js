export async function onRequest({ request }) {
  const upstream = new URL(request.url);
  upstream.protocol = "https:";
  upstream.hostname = "sunrisewithenoh.sunrisewithenoh.workers.dev";
  upstream.port = "";

  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.set("x-forwarded-host", new URL(request.url).host);
  headers.set("x-forwarded-proto", "https");

  const proxiedRequest = new Request(upstream, {
    method: request.method,
    headers,
    body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body,
    redirect: "manual",
  });

  return fetch(proxiedRequest);
}
