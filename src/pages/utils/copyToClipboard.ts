export function copyToClipboard(text: string): boolean {
  try {
    window.electronAPI.copyToClipboard(text);

    return true;
  } catch {
    return false;
  }
}
