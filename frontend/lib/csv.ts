/** Small CSV helpers for exporting the results table. */

function escapeCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  const text = String(value);
  // Quote only when needed, and double any embedded quotes.
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/** Build a CSV document from a header row plus data rows. */
export function toCsv(rows: (string | number | null | undefined)[][]): string {
  return rows.map((row) => row.map(escapeCell).join(",")).join("\r\n");
}

/** Trigger a client-side download of a CSV document. */
export function downloadCsv(filename: string, csv: string): void {
  // The BOM keeps Excel on Windows from mangling accented names.
  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Release the blob once the browser has started the download.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
