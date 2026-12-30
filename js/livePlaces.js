// MR. VAIDYA — HYPER-LOCAL REAL-TIME Indian Places Lookup (Sector / Colony / PIN Code!)
// 1. Geocodes ANY Indian locality (e.g. "Noida Sector 62", "Dwarka Sec 12", "Gomti Nagar", "201301")
//    via OpenStreetMap Nominatim (free, zero API key).
// 2. Fetches REAL nearby hospitals, clinics, doctors, dentists, labs & pharmacies via Overpass API.
// 3. Returns real names, real distances (Haversine km), addresses, phones & Google Maps directions.

window.LivePlacesAPI = (function () {
  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  async function geocodeLocality(query) {
    const q = String(query || "").trim();
    if (!q) return { ok: false };
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=in&q=${encodeURIComponent(q)}`;
      const resp = await fetch(url, { headers: { "Accept": "application/json" } });
      if (!resp.ok) return { ok: false };
      const arr = await resp.json();
      if (!Array.isArray(arr) || !arr.length) return { ok: false };
      const hit = arr[0];
      return {
        ok: true,
        lat: parseFloat(hit.lat),
        lng: parseFloat(hit.lon),
        displayName: hit.display_name || q
      };
    } catch (_) {
      return { ok: false };
    }
  }

  async function fetchRealNearbyPlaces(lat, lng, radiusMeters = 3500) {
    if (lat == null || lng == null) return { ok: false, items: [] };

    const query = `
[out:json][timeout:12];
(
  node["amenity"~"hospital|clinic|doctors|pharmacy|dentist"](around:${radiusMeters},${lat},${lng});
  way["amenity"~"hospital|clinic|doctors|pharmacy|dentist"](around:${radiusMeters},${lat},${lng});
  node["healthcare"~"laboratory|diagnostic|clinic|hospital|doctor|physiotherapist|optometrist"](around:${radiusMeters},${lat},${lng});
  way["healthcare"~"laboratory|diagnostic|clinic|hospital"](around:${radiusMeters},${lat},${lng});
);
out center 45;
`.trim();

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 11000);
      const resp = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: `data=${encodeURIComponent(query)}`,
        signal: controller.signal
      });
      clearTimeout(timer);
      if (!resp.ok) return { ok: false, items: [] };

      const data = await resp.json();
      const elements = Array.isArray(data?.elements) ? data.elements : [];
      const seen = new Set();
      const parsed = [];

      for (const el of elements) {
        const tags = el.tags || {};
        const name = (tags.name || "").trim();
        if (!name || seen.has(name.toLowerCase())) continue;
        seen.add(name.toLowerCase());

        const plat = el.lat ?? el.center?.lat;
        const plng = el.lon ?? el.center?.lon;
        if (plat == null || plng == null) continue;

        const distKm = haversineKm(lat, lng, plat, plng);
        const amenity = (tags.amenity || tags.healthcare || "clinic").toLowerCase();
        const type =
          amenity.includes("pharmacy") ? "pharmacy"
          : amenity.includes("lab") || amenity.includes("diagnostic") ? "lab"
          : amenity.includes("hospital")
            ? (tags["operator:type"] === "government" || /aiims|govt|government|civil|safdarjung|district|esic|cghs|phc|chc|municipal/i.test(name) ? "govt" : "private")
          : "clinic";

        const isEmergency = tags.emergency === "yes" || amenity === "hospital" || tags.opening_hours === "24/7";
        const addrParts = [
          tags["addr:housenumber"],
          tags["addr:street"],
          tags["addr:suburb"] || tags["addr:neighbourhood"],
          tags["addr:city"]
        ].filter(Boolean);
        const phone = tags.phone || tags["contact:phone"] || null;
        const specialtyTag = tags["healthcare:speciality"]
          ? tags["healthcare:speciality"].replace(/;/g, ", ")
          : null;

        parsed.push({
          id: `osm_${el.id}`,
          isLiveReal: true,
          initials: type === "pharmacy" ? "RX" : type === "lab" ? "LB" : type === "govt" ? "GV" : type === "clinic" ? "CL" : "HP",
          name,
          specialty: specialtyTag
            ? `${specialtyTag.charAt(0).toUpperCase() + specialtyTag.slice(1)} (Verified OSM)`
            : (type === "pharmacy" ? "Medical Store / Pharmacy"
              : type === "lab" ? "Diagnostic / Pathology Lab"
              : amenity === "dentist" ? "Dental Clinic"
              : type === "govt" ? "Government Hospital / PHC"
              : type === "clinic" ? "Local Clinic / Doctor"
              : "Hospital (Verified OSM)"),
          hospitalDisplay: addrParts.length ? addrParts.join(", ") : `Exact GPS: ${plat.toFixed(4)}, ${plng.toFixed(4)}`,
          type,
          isVideo: false,
          isEmergency,
          exp: tags.opening_hours || (isEmergency ? "24×7 / Check" : "Check Hours"),
          rating: "Real Place",
          fee: type === "govt" ? "Govt / Low Fee" : "Walk-in / Call",
          next: tags.opening_hours || "Tap Map for Live Hours",
          phone,
          langs: "Real OpenStreetMap Place",
          distanceKm: distKm,
          distanceLabel: `${distKm.toFixed(2)} km away`,
          angleDeg: ((Math.atan2(plat - lat, plng - lng) * 180) / Math.PI + 360) % 360,
          emergencyTag: type === "pharmacy" ? "Pharmacy" : type === "lab" ? "Diagnostic Lab" : isEmergency ? "24×7 / Hospital" : type === "govt" ? "Govt Hospital" : "Nearby Clinic",
          mapUrl: `https://www.google.com/maps/dir/?api=1&destination=${plat.toFixed(6)},${plng.toFixed(6)}`
        });
      }

      parsed.sort((a, b) => a.distanceKm - b.distanceKm);
      return { ok: parsed.length > 0, items: parsed.slice(0, 18) };
    } catch (_) {
      return { ok: false, items: [] };
    }
  }

  return { geocodeLocality, fetchRealNearbyPlaces };
})();
