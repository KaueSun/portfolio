// Public GitHub contribution calendar of the last year, for the activity panel.
// The CDN keeps each answer for an hour, so the graph updates on its own without a token.
const user = 'KaueSun';

export function parseCalendar(html) {
  const days = Array.from(html.matchAll(/<td\b[^>]*\bdata-date="[^>]*>/g), ([cell]) => ({
    date: cell.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1],
    level: cell.match(/data-level="([0-4])"/)?.[1],
  })).filter(({ date, level }) => date && level).sort((a, b) => a.date.localeCompare(b.date));
  const total = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/)?.[1];
  if (!days.length || !total) throw new Error('GitHub calendar not recognised');
  // One digit per day, from the first Sunday shown by GitHub until today.
  return {
    total: Number(total.replaceAll(',', '')),
    from: days[0].date,
    levels: days.map(({ level }) => level).join(''),
  };
}

export async function GET() {
  try {
    const response = await fetch(`https://github.com/users/${user}/contributions`, {
      headers: { accept: 'text/html', 'accept-language': 'en', 'x-requested-with': 'XMLHttpRequest' },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    return Response.json(parseCalendar(await response.text()), {
      headers: { 'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400, stale-if-error=604800' },
    });
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'unavailable' }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
