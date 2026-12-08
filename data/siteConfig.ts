export const BRAND_NAME = "The Life Savers";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://www.thelifesavers.in")
).replace(/\/+$/, "");

export const BRAND_WHATSAPP_DISPLAY = "+91 72068 97771";
export const BRAND_WHATSAPP_NUMBER = "917206897771";
