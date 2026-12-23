/**
 * Sends a form to Web3Forms, which emails it on. The static site has no server,
 * so forms post straight from the browser. The access key is public by design:
 * it maps to the recipient on Web3Forms' side, so the address never appears here.
 */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

/**
 * Honeypot: a hidden `website` field that humans leave empty. Bots fill it, and
 * they get a quiet success so they don't retry. The field is never sent.
 */
export async function submitToWeb3Forms(subject: string, fields: Record<string, string>): Promise<void> {
  const { website, ...rest } = fields;
  if (website) return;
  if (!WEB3FORMS_KEY) throw new Error("Sorry — the form isn't configured. Please try again later.");
  const sorry = "Sorry — we couldn't send that. Please try again later.";
  let res: Response;
  try {
    res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: "gosynapse.net",
        replyto: rest.email, // reply goes straight to the enquirer
        ...rest,
      }),
    });
  } catch {
    // Offline or blocked: show the same message as a refused send, not the browser's.
    throw new Error(sorry);
  }
  const data = (await res.json().catch(() => ({}))) as { success?: boolean };
  if (!res.ok || !data.success) {
    throw new Error(sorry);
  }
}
