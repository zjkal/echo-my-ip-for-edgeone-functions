export default function onRequest({ request }) {
  const eo = request.eo || {};
  const ip = eo.clientIp || "";
  const geo = eo.geo || {};

  return new Response(
    JSON.stringify({
      ip,
      country: geo.countryName,
      region: geo.regionName,
      city: geo.cityName,
      asn: geo.asn,
    }),
    {
      headers: { "content-type": "application/json; charset=utf-8" },
    }
  );
}
