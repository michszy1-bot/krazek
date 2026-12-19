// Most do natywnej wersji z App Store'a / instalacji (Capacitor). W Safari nic tu nie działa,
// a aplikacja zachowuje się jak dotąd.

const cap = () => globalThis.Capacitor;

export const isNative = () => Boolean(cap()?.isNativePlatform?.());

// Wtyczki rejestruje natywny most Capacitora, więc nie trzeba dołączać ich kodu JS.
const plugin = (name) => cap()?.Plugins?.[name] ?? cap()?.registerPlugin?.(name);

/**
 * Zapisuje plik w folderze aplikacji (Pliki › Na iPhonie › Forma). Zwraca jego adres.
 * Plik o tej samej nazwie jest zastępowany, więc zostaje zawsze najnowsza wersja.
 */
export async function writeDocument(name, text) {
  const { uri } = await plugin('Filesystem').writeFile({ path: name, data: text, directory: 'DOCUMENTS', encoding: 'utf8' });
  return uri;
}

/** Zapisuje plik i otwiera arkusz udostępniania, np. żeby wysłać kopię do iCloud Drive. Zwraca false po anulowaniu. */
export async function shareDocument(name, text, title) {
  const uri = await writeDocument(name, text);
  try {
    await plugin('Share').share({ title, files: [uri] });
    return true;
  } catch (error) {
    // Anulowanie arkusza to nie błąd: plik i tak leży w folderze aplikacji.
    if (/cancel/i.test(String(error?.message ?? error))) return false;
    throw error;
  }
}
