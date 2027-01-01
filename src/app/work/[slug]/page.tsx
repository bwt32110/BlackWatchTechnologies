import { notFound } from "next/navigation";
import { Product } from "@/look/Product";
import { findShop } from "@/look/shops";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const shop = findShop((await params).slug);
  return shop ? { title: shop.name.en, description: shop.line.en, openGraph: { images: [shop.cover] } } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!findShop(slug)) notFound();
  return <Product slug={slug} />;
}
