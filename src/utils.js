// Makes a file name safe to use as a Supabase Storage object key.
export function safeFileName(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_");
}

// Returns the url only if it is a plain http(s) link, otherwise undefined.
export function safeUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:" ? url : undefined;
  } catch {
    return undefined;
  }
}
