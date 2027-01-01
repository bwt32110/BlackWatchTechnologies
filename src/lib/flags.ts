/**
 * Google log-in shows only when it is really switched on.
 * First turn on the Google provider in Supabase (Authentication → Providers), then set
 * NEXT_PUBLIC_GOOGLE_LOGIN=1 in the hosting settings and deploy again.
 */
export const GOOGLE_LOGIN = process.env.NEXT_PUBLIC_GOOGLE_LOGIN === "1";
