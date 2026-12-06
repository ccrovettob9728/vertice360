"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, Upload } from "lucide-react";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/png",
  "image/webp",
];

export function WorkWithUsForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(false);
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get("attachment");

    if (!(file instanceof File) || file.size === 0) {
      setError("Adjunta tu CV o documento.");
      return;
    }
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("El archivo debe ser PDF, Word o una imagen.");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError("El archivo no puede superar 5 MB.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/work-with-us", {
        method: "POST",
        body: data,
      });

      if (!response.ok) {
        const result: unknown = await response.json().catch(() => null);
        const apiError =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "No pudimos enviar tu postulación.";
        throw new Error(apiError);
      }

      form.reset();
      setSent(true);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "No pudimos enviar tu postulación.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="work-form" onSubmit={handleSubmit} encType="multipart/form-data">
      <div className="work-form__grid">
        <label>Correo electrónico
          <input name="email" type="email" placeholder="tu@email.cl" autoComplete="email" maxLength={254} required />
        </label>
        <label>Nombre y apellido
          <input name="name" placeholder="Tu nombre" autoComplete="name" maxLength={120} required />
        </label>
      </div>
      <label>Cuéntanos sobre ti
        <textarea name="message" rows={4} maxLength={2000} placeholder="Experiencia, cargo de interés o motivo de tu postulación" />
      </label>
      <label className="work-form__file">
        <span><Upload size={18} /> Adjuntar CV o documento</span>
        <input name="attachment" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp" required />
        <small>PDF, Word o imagen · Máximo 5 MB</small>
      </label>
      <button className="button button--copper" type="submit" disabled={submitting}>
        {submitting ? "Enviando..." : "Enviar postulación"} <ArrowUpRight size={17} />
      </button>
      {sent && <p className="work-form__success" role="status"><CheckCircle2 size={16} /> Tu postulación fue enviada a nuestro equipo.</p>}
      {error && <p className="work-form__error" role="alert">{error}</p>}
      <p className="work-form__legal">Al enviar, autorizas el uso de estos datos únicamente para evaluar tu postulación.</p>
    </form>
  );
}
