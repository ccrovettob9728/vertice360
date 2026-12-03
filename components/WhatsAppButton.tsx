const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "56920990951";
const message = encodeURIComponent("Hola, quisiera solicitar información sobre los servicios de VÉRTICE SEGURIDAD.");

export function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a Vértice Seguridad por WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16.04 3.2A12.72 12.72 0 0 0 5.33 22.39L3.45 28.8l6.57-1.83A12.73 12.73 0 1 0 16.04 3.2Zm0 23.26a10.53 10.53 0 0 1-5.37-1.47l-.38-.23-3.9 1.09 1.04-3.8-.25-.39A10.54 10.54 0 1 1 16.04 26.46Zm5.79-7.89c-.32-.16-1.88-.93-2.17-1.04-.29-.1-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.63 0 1.56 1.14 3.06 1.29 3.27.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.37.18-1.51-.08-.14-.29-.21-.61-.37Z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}
