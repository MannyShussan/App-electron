export function pasteFromClipboard(): string {
  try {
    const text = window.electronAPI.pasteFromClipboard();

    return text;
  } catch {
    return "";
  }
}
