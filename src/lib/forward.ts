/**
 * The forms on this site submit to ShopCube's own endpoints on shopcube.co.uk, the
 * same ones its live forms use. Those endpoints only accept requests from their own
 * pages, so the browser posts here and the server passes the body on unchanged,
 * returning ShopCube's real reply (including its validation messages).
 */
const ORIGIN = "https://www.shopcube.co.uk";
const MAX_BYTES = 20_000;

export async function forward(
  request: Request,
  path: "contact" | "partners-consultant" | "partners-vendor",
) {
  const text = await request.text();
  if (text.length > MAX_BYTES) {
    return Response.json(
      { error: "That message is too long to send." },
      { status: 413 },
    );
  }
  try {
    JSON.parse(text);
  } catch {
    return Response.json(
      { error: "Something went wrong sending your message." },
      { status: 400 },
    );
  }

  try {
    const res = await fetch(`${ORIGIN}/api/${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: ORIGIN,
        Referer: `${ORIGIN}/`,
      },
      body: text,
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });
    const body = await res.json().catch(() => ({}));
    return Response.json(body, { status: res.status });
  } catch {
    return Response.json(
      {
        error:
          "We couldn't reach ShopCube just now. Please try again, or email info@shopcube.co.uk.",
      },
      { status: 502 },
    );
  }
}
