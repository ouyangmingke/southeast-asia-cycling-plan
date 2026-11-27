/**
 * @param {string} gpxText
 * @returns {[number, number][]} [lat, lng]
 */
export function parseGpxTrackPoints(gpxText) {
  const doc = new DOMParser().parseFromString(gpxText, 'text/xml')
  const pts = [...doc.querySelectorAll('trkpt')]
  return pts
    .map((el) => {
      const lat = Number.parseFloat(el.getAttribute('lat') ?? '')
      const lon = Number.parseFloat(el.getAttribute('lon') ?? '')
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null
      return [lat, lon]
    })
    .filter((p) => p !== null)
}