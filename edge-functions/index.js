export default function onRequest({ request }) {
  return new Response(request.eo.clientIp, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
    },
  });
}
