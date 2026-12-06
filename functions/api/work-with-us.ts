import { EmailMessage } from "cloudflare:email";

interface Environment {
  WORK_WITH_US_EMAIL: SendEmail;
}

interface SendEmail {
  send(message: EmailMessage): Promise<void>;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_REQUEST_SIZE = 6 * 1024 * 1024;
const MAX_MESSAGE_LENGTH = 2000;
const ACCEPTED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

async function parseLimitedFormData(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  if (!/^multipart\/form-data\s*;/i.test(contentType) || !request.body) return null;

  try {
    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalSize = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalSize += value.byteLength;
      if (totalSize > MAX_REQUEST_SIZE) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }

    const body = new Uint8Array(totalSize);
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }

    return await new Response(body, { headers: { "Content-Type": contentType } }).formData();
  } catch {
    return null;
  }
}

function safeHeader(value: string, maxLength = 200) {
  return value.replace(/[\r\n]+/g, " ").replace(/[^\x20-\x7EáéíóúÁÉÍÓÚñÑüÜ]/g, "").slice(0, maxLength);
}

function safeFilename(value: string) {
  return value.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120) || "adjunto";
}

function toBase64(bytes: Uint8Array) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function hasExpectedFileSignature(type: string, bytes: Uint8Array) {
  if (type === "application/pdf") {
    return bytes.length >= 5 && String.fromCharCode(...bytes.subarray(0, 5)) === "%PDF-";
  }
  if (type === "application/msword") {
    return bytes.length >= 8 && bytes.subarray(0, 8).join(",") === "208,207,17,224,161,177,26,225";
  }
  if (type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    return bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;
  }
  if (type === "image/jpeg") {
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (type === "image/png") {
    return bytes.length >= 8 && bytes.subarray(0, 8).join(",") === "137,80,78,71,13,10,26,10";
  }
  if (type === "image/webp") {
    return bytes.length >= 12 &&
      String.fromCharCode(...bytes.subarray(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.subarray(8, 12)) === "WEBP";
  }
  return false;
}

export async function onRequestPost(context: { request: Request; env: Environment }) {
  if (context.request.headers.get("origin") !== new URL(context.request.url).origin) {
    return Response.json({ error: "Solicitud no permitida." }, { status: 403 });
  }

  const data = await parseLimitedFormData(context.request);
  if (!data) {
    return Response.json({ error: "Formulario inválido o demasiado grande." }, { status: 400 });
  }

  try {
    const rawEmail = data.get("email");
    const rawName = data.get("name");
    const rawMessage = data.get("message");
    const file = data.get("attachment");

    if (
      typeof rawEmail !== "string" ||
      typeof rawName !== "string" ||
      (rawMessage !== null && typeof rawMessage !== "string")
    ) {
      return Response.json({ error: "Completa tu nombre y correo electrónico." }, { status: 400 });
    }

    const emailInput = rawEmail.trim();
    const nameInput = rawName.trim();
    const messageInput = (rawMessage || "").trim();

    if (
      !emailInput ||
      emailInput.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput) ||
      !nameInput ||
      nameInput.length > 120
    ) {
      return Response.json({ error: "Completa tu nombre y correo electrónico." }, { status: 400 });
    }
    if (messageInput.length > MAX_MESSAGE_LENGTH) {
      return Response.json({ error: "El mensaje no puede superar 2000 caracteres." }, { status: 400 });
    }
    const email = safeHeader(emailInput, 254);
    const name = safeHeader(nameInput, 120);
    const message = safeHeader(messageInput, MAX_MESSAGE_LENGTH);
    if (!(file instanceof File) || file.size === 0) {
      return Response.json({ error: "Adjunta tu CV o documento." }, { status: 400 });
    }
    if (!ACCEPTED_TYPES.has(file.type)) {
      return Response.json({ error: "El archivo debe ser PDF, Word o una imagen." }, { status: 400 });
    }
    if (file.size > MAX_FILE_SIZE) {
      return Response.json({ error: "El archivo no puede superar 5 MB." }, { status: 400 });
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    if (!hasExpectedFileSignature(file.type, bytes)) {
      return Response.json({ error: "El contenido del archivo no coincide con su formato." }, { status: 400 });
    }

    const boundary = `----vertice-${crypto.randomUUID()}`;
    const filename = safeFilename(file.name);
    const body = [
      `From: VERTICE SEGURIDAD <noreply@verticeseguridad.cl>`,
      `To: contacto@verticeseguridad.cl`,
      `Reply-To: ${email}`,
      `Subject: Quiero trabajar con ustedes — ${name}`,
      "MIME-Version: 1.0",
      `Content-Type: multipart/mixed; boundary=\"${boundary}\"`,
      "",
      `--${boundary}`,
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      "Solicitud de incorporación",
      "",
      `Nombre: ${name}`,
      `Correo: ${email}`,
      "",
      "Mensaje:",
      message || "Sin mensaje adicional.",
      "",
      `--${boundary}`,
      `Content-Type: ${file.type}; name=\"${filename}\"`,
      "Content-Transfer-Encoding: base64",
      `Content-Disposition: attachment; filename=\"${filename}\"`,
      "",
      toBase64(bytes),
      `--${boundary}--`,
      "",
    ].join("\r\n");

    await context.env.WORK_WITH_US_EMAIL.send(
      new EmailMessage(
        "noreply@verticeseguridad.cl",
        "contacto@verticeseguridad.cl",
        body,
      ),
    );

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Work-with-us submission failed", error);
    return Response.json({ error: "No fue posible enviar la postulación." }, { status: 500 });
  }
}
