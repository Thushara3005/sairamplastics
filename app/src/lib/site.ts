export const SITE = {
  name: "Sairam Plastics",
  tagline: "HDPE Bottle Manufacturer, Hyderabad",
  description:
    "HDPE bottle manufacturing and bulk product supply from Hyderabad, Telangana. Sizes from 50 ML to 1000 ML in multiple colours. MOQ 1000 Nos.",
  phones: ["8885038248", "9515999313"] as const,
  whatsapp: "918885038248",
  email: "sairamplastics1995@gmail.com",
  hours: "8:00 AM – 8:00 PM",
  gst: "36DKFPP4556J1ZO",
  address: {
    line1: "#3-5/7, Thurkayamjal, Injapur",
    city: "Hyderabad",
    district: "RR District",
    state: "Telangana",
    country: "India",
  },
} as const;

export function tel(phone: string) {
  return `tel:+91${phone}`;
}

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function whatsappForProduct(input: {
  productName: string;
  size?: string;
  colour?: string;
  quantity?: number | string;
}) {
  const lines = [
    `Hello ${SITE.name},`,
    "",
    `I am interested in the ${input.productName}.`,
  ];
  if (input.size) lines.push(`Size: ${input.size}`);
  if (input.colour) lines.push(`Colour: ${input.colour}`);
  if (input.quantity) lines.push(`Required Quantity: ${input.quantity} Nos`);
  lines.push("", "Please share the quotation and availability details.");
  return whatsappLink(lines.join("\n"));
}

export function whatsappGeneral() {
  return whatsappLink(
    `Hello ${SITE.name}, I would like to know more about your HDPE bottles.`,
  );
}
