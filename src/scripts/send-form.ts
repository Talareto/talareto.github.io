// Wspólna wysyłka formularzy (wycena i kontakt) do skryptu PHP na hostingu
// (public/api/wyslij.php → skrzynka biura).
// Gdy wysyłka się nie uda, formularz pokazuje komunikat z mailem i telefonem biura.

export const FORM_ENDPOINT = "/api/wyslij.php";

const SEND_ERROR =
  "Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę albo napisz na biuro@canlead.pl lub zadzwoń: +48 734 184 042.";

export type SendResult = { status: "sent" } | { status: "error"; message: string };

export async function sendForm(
  type: "wycena" | "kontakt",
  data: Record<string, string>,
  extra: { website?: string; startedAt?: number },
): Promise<SendResult> {
  let res: Response;
  try {
    res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ type, ...data, website: extra.website ?? "", _t: extra.startedAt ?? 0 }),
    });
  } catch {
    return { status: "error", message: SEND_ERROR };
  }

  // Odpowiedź, która nie jest JSON-em (np. serwer bez PHP albo strona błędu), traktujemy jak nieudaną wysyłkę
  const isJson = (res.headers.get("content-type") ?? "").includes("application/json");
  const json = isJson ? await res.json().catch(() => null) : null;
  if (res.ok && json?.success) return { status: "sent" };

  // Błąd po stronie klienta (4xx: np. brak wymaganego pola, za dużo zgłoszeń) — pokaż komunikat skryptu.
  // Błąd serwera (5xx) może zawierać szczegóły techniczne, więc wtedy pokazujemy komunikat ogólny.
  const serverMessage = res.status >= 400 && res.status < 500 && typeof json?.message === "string" ? json.message : "";
  return { status: "error", message: serverMessage || SEND_ERROR };
}
