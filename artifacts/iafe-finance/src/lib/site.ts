export const AUTH_URL = "https://financas.iafeoficial.com/auth";
export const WHATSAPP_URL =
  "https://wa.me/5519991679072?text=Quero%20Conhecer%20a%20IAFE%20Finance";
export const INSTAGRAM_URL = "https://instagram.com/iafefinance";
/** Build de prévia (artefato): sem webhook; o formulário abre o WhatsApp. */
export const IS_PREVIEW = import.meta.env.VITE_ARTIFACT === "1";
export const WHATSAPP_NUMBER = "5519991679072";
export const CONTACT_WEBHOOK_URL = IS_PREVIEW
  ? ""
  : "https://n8n-sgo8ksokg404ocg8sgc4sooc.vemprajogo.com/webhook/Leads-LP-finance";

export const PRICE = "29,90";

export const planFeatures = [
  "Acesso completo à FÊH no WhatsApp",
  "Registro ilimitado de gastos e receitas",
  "Controle automático e categorização inteligente",
  "Consultas de saldo em tempo real",
  "Painel financeiro completo (web e app PWA, opcional)",
  "Lista de compras / supermercado",
  "Orçamento por categoria",
  "Controle de cartão de crédito",
  "Agendamentos e lembretes",
];
