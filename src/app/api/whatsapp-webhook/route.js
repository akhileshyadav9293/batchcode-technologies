import { createHmac, timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const AUTO_REPLY =
  "Hi! BatchCode Technologies se sampark karne ke liye dhanyavaad. Aapko kis tarah ki website ya software chahiye? Apna naam aur project ki details yahin bhej dein. Hamari team jald hi aapse sampark karegi.";

function textResponse(status, body) {
  return new Response(body, {
    status,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

function hasValidSignature(rawBody, signature, appSecret) {
  if (!signature.startsWith("sha256=")) return false;

  const signatureHex = signature.slice("sha256=".length);
  if (!/^[\da-f]{64}$/i.test(signatureHex)) return false;

  const received = Buffer.from(signatureHex, "hex");
  const expected = createHmac("sha256", appSecret).update(rawBody).digest();

  return received.length === expected.length && timingSafeEqual(received, expected);
}

function getIncomingMessages(payload) {
  if (!payload || !Array.isArray(payload.entry)) return [];

  return payload.entry.flatMap((entry) => {
    if (!entry || !Array.isArray(entry.changes)) return [];

    return entry.changes.flatMap((change) =>
      Array.isArray(change?.value?.messages) ? change.value.messages : [],
    );
  });
}

async function sendAutoReply(recipient) {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const graphApiVersion = process.env.WHATSAPP_GRAPH_API_VERSION;

  if (!accessToken || !phoneNumberId || !graphApiVersion) {
    console.error("WhatsApp Cloud API environment variables are not configured.");
    return false;
  }

  if (!/^v\d+\.\d+$/.test(graphApiVersion)) {
    console.error("WHATSAPP_GRAPH_API_VERSION must use the format vNN.N.");
    return false;
  }

  let response;
  try {
    response = await fetch(
      `https://graph.facebook.com/${graphApiVersion}/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: recipient,
          type: "text",
          text: { body: AUTO_REPLY },
        }),
      },
    );
  } catch (error) {
    console.error("WhatsApp Cloud API request failed.", error);
    return false;
  }

  if (!response.ok) {
    console.error(`WhatsApp Cloud API returned HTTP ${response.status}.`);
    return false;
  }

  return true;
}

export async function GET(request) {
  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN;
  if (!verifyToken) {
    console.error("WHATSAPP_VERIFY_TOKEN is not configured.");
    return textResponse(500, "Webhook is not configured.");
  }

  const query = new URL(request.url).searchParams;
  if (
    query.get("hub.mode") !== "subscribe" ||
    query.get("hub.verify_token") !== verifyToken ||
    !query.get("hub.challenge")
  ) {
    return textResponse(403, "Webhook verification failed.");
  }

  return textResponse(200, query.get("hub.challenge"));
}

export async function POST(request) {
  const rawBody = await request.text();
  const appSecret = process.env.WHATSAPP_APP_SECRET;

  if (!appSecret) {
    console.error("WHATSAPP_APP_SECRET is not configured.");
    return textResponse(500, "Webhook is not configured.");
  }

  const signature = request.headers.get("x-hub-signature-256") || "";
  if (!hasValidSignature(rawBody, signature, appSecret)) {
    return textResponse(401, "Invalid webhook signature.");
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return textResponse(400, "Invalid JSON payload.");
  }

  const hiMessages = getIncomingMessages(payload).filter(
    (message) =>
      message.type === "text" &&
      typeof message.text?.body === "string" &&
      message.text.body.trim().toLowerCase() === "hi" &&
      typeof message.from === "string" &&
      message.from.length > 0,
  );

  for (const message of hiMessages) {
    const sent = await sendAutoReply(message.from);
    if (!sent) return textResponse(502, "Could not send WhatsApp auto-reply.");
  }

  return textResponse(200, "EVENT_RECEIVED");
}
