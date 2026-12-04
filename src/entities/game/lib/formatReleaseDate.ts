const formatter = new Intl.DateTimeFormat('en', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  // Fixed zone: the server and the browser must produce the same string,
  // otherwise hydration fails for users east or west of UTC.
  timeZone: 'UTC',
});

/** Formats an ISO date (YYYY-MM-DD) for display, identically on server and client. */
export const formatReleaseDate = (isoDate: string): string => formatter.format(new Date(isoDate));
