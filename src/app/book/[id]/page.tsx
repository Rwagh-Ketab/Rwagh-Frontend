// app/book/[id]/page.tsx
import type { Metadata } from "next";
import BASE_URL from "@/const/config";
import BookPage from "./BookPage";

// ✅ Dynamic Metadata
export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  try {
    const res = await fetch(`${BASE_URL}/bookcase/books/${id}`, { cache: "no-cache" });
    if (!res.ok) throw new Error("Book not found");

    const data = await res.json();

    const shortDescription =
      data.description?.substring(0, 160) ||
      `کتاب ${data.title} نوشته ${data.author} با قیمت ${Number(
        data.sale_price
      ).toLocaleString("fa-IR")} تومان`;

    const canonicalUrl = `https://rwagh.ir/book/${id}`;

    return {
      title: data.title,
      description: shortDescription,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        type: "book",
        url: canonicalUrl,
        title: data.title,
        description: shortDescription,
        images: data.front_image_details?.image
          ? [
            {
              url: data.front_image_details.image,
              width: 400,
              height: 600,
              alt: data.title,
            },
          ]
          : [],
        siteName: "رواق",
      },
      twitter: {
        card: data.front_image_details?.image ? "summary_large_image" : "summary",
        title: data.title,
        description: shortDescription,
        images: data.front_image_details?.image ? [data.front_image_details.image] : [],
      },
      keywords: `کتاب, ${data.title}, ${data.author}, ${data.category_title}, کتاب دست دوم`,
    };
  } catch {
    return {
      title: "کتاب پیدا نشد",
      description: "کتاب مورد نظر یافت نشد",
    };
  }
}

// ✅ Server Component Wrapper
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'کتاب',
          sku: id,
          brand: { '@type': 'Brand', name: 'رواق' },
          offers: { '@type': 'Offer', priceCurrency: 'IRR' }
        })
      }}
    />
    <BookPage id={Number(id)} />
  </>
  ;
}
