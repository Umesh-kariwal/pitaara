export const BOUTIQUE_WHATSAPP_NUMBER = "+91 73004 07899";
export const BOUTIQUE_WHATSAPP_RAW = "917300407899";
export const BOUTIQUE_WHATSAPP_BASE_URL = `https://api.whatsapp.com/send?phone=${BOUTIQUE_WHATSAPP_RAW}`;

export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return BOUTIQUE_WHATSAPP_BASE_URL;
  }
  return `https://api.whatsapp.com/send?phone=${BOUTIQUE_WHATSAPP_RAW}&text=${encodeURIComponent(
    message.trim()
  )}`;
}

export function buildProductEnquiryMessage(params: {
  productName: string;
  priceFormatted: string;
  selectedSize?: string;
}): string {
  const sizePart = params.selectedSize ? ` in size ${params.selectedSize}` : "";
  return `Hello PITAARA by PREET, I would like to enquire about "${params.productName}" (${params.priceFormatted})${sizePart}. Could you please share availability and customization details?`;
}

export function buildRentalEnquiryMessage(params: {
  itemName: string;
  rentalPriceFormatted: string;
  selectedSize?: string;
}): string {
  const sizePart = params.selectedSize ? ` (Size: ${params.selectedSize})` : "";
  return `Hello PITAARA by PREET, I am interested in renting "${params.itemName}" (${params.rentalPriceFormatted})${sizePart}. Please let me know available dates and fitting details.`;
}

export function buildCustomDesignMessage(params?: {
  occasion?: string;
  notes?: string;
}): string {
  if (!params?.occasion && !params?.notes) {
    return "Hello PITAARA by PREET, I would like to book a consultation for a custom-designed outfit.";
  }
  const parts = ["Hello PITAARA by PREET, I would like to enquire about a custom-designed outfit."];
  if (params.occasion) parts.push(`Occasion: ${params.occasion}.`);
  if (params.notes) parts.push(`Notes: ${params.notes}`);
  return parts.join(" ");
}
