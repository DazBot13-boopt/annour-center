import Link from "next/link";
import Image from "next/image";
import { requireAdmin } from "@/lib/auth";
import { listProducts, productDisplaySrc } from "@/lib/catalog";
import { PRODUCT_CATEGORIES, type ProductCategory } from "@/lib/domain";
import { formatPrice } from "@/lib/format";
import { upsertProductAction, toggleProductAction, removeProductImageAction } from "@/app/admin/produits/actions";

const images = ["", "img-yaourt.jpg", "img-baobab.jpg", "img-parfums.jpg", "img-jus-frais.jpg", "img-jus-rouges.jpg"] as const;
const imageNames: Record<(typeof images)[number], string> = { "": "Aucune image", "img-yaourt.jpg": "Yaourt maison", "img-baobab.jpg": "Baobab", "img-parfums.jpg": "Parfums", "img-jus-frais.jpg": "Jus frais", "img-jus-rouges.jpg": "Jus rouges" };
const categoryNames: Record<ProductCategory, string> = { YAOURT: "Yaourt", JUS: "Jus", SERVICE: "Service" };
const fieldClass = "mt-1 min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm text-brand-deep";

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ id?: string; result?: string }> }) {
  await requireAdmin();
  const params = await searchParams;
  const products = await listProducts();
  const editing = products.find((product) => product.id === params.id);
  const resultMessages: Record<string, string> = { created: "Produit créé.", updated: "Modifications enregistrées.", invalid: "Certaines informations sont invalides. Vérifiez le formulaire." };
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-7"><p className="text-sm font-semibold text-muted">Catalogue</p><h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">Gestion des produits</h1></div>
      {params.result && resultMessages[params.result] && <p role="status" className="mb-5 rounded-xl border border-brand/20 bg-surface p-4 text-sm font-semibold">{resultMessages[params.result]}</p>}
      <section id="formulaire" className="mb-8 rounded-panel border border-line/70 bg-surface p-5 shadow-soft sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-black">{editing ? "Modifier le produit" : "Ajouter un produit"}</h2><p className="mt-1 text-sm text-muted">Un prix vide signifie « prix sur demande ».</p></div>{editing && <Link href="/admin/produits#formulaire" className="text-sm font-bold text-brand hover:underline">Créer un nouveau</Link>}</div>
        <form action={upsertProductAction} className="grid gap-4 sm:grid-cols-2">
          {editing && <input type="hidden" name="id" value={editing.id} />}
          <div><label htmlFor="name" className="text-sm font-semibold">Nom</label><input id="name" name="name" required minLength={2} maxLength={120} defaultValue={editing?.name ?? ""} className={fieldClass} /></div>
          <div><label htmlFor="category" className="text-sm font-semibold">Catégorie</label><select id="category" name="category" defaultValue={editing?.category ?? PRODUCT_CATEGORIES[0]} className={fieldClass}>{PRODUCT_CATEGORIES.map((category) => <option key={category} value={category}>{categoryNames[category]}</option>)}</select></div>
          <div><label htmlFor="price" className="text-sm font-semibold">Prix (F CFA)</label><input id="price" name="price" type="number" min="0" step="1" defaultValue={editing?.price ?? ""} className={fieldClass} /></div>
          <div><label htmlFor="unit" className="text-sm font-semibold">Unité (facultative)</label><input id="unit" name="unit" maxLength={30} defaultValue={editing?.unit ?? ""} className={fieldClass} /></div>
          <div><label htmlFor="image" className="text-sm font-semibold">Image</label><select id="image" name="image" defaultValue={editing?.image ?? ""} className={fieldClass}>{images.map((image) => <option key={image || "none"} value={image}>{imageNames[image]}</option>)}</select></div>
          <div><label htmlFor="imageFile" className="text-sm font-semibold">Ou téléverser une photo</label><input id="imageFile" name="imageFile" type="file" accept="image/jpeg,image/png,image/webp,image/gif" className={fieldClass} /><p className="mt-1 text-xs text-muted">JPG, PNG ou WebP — 2 Mo maximum. La photo téléversée remplace l’illustration.</p></div>
          <div><label htmlFor="sortOrder" className="text-sm font-semibold">Ordre d’affichage</label><input id="sortOrder" name="sortOrder" type="number" min="0" max="999" defaultValue={editing?.sortOrder ?? 0} className={fieldClass} /></div>
          <div className="sm:col-span-2"><label htmlFor="description" className="text-sm font-semibold">Description</label><textarea id="description" name="description" rows={3} maxLength={300} defaultValue={editing?.description ?? ""} className={`${fieldClass} py-3`} /></div>
          <div className="sm:col-span-2"><button type="submit" className="min-h-11 rounded-full bg-brand px-6 text-sm font-bold text-white hover:brightness-110">{editing ? "Enregistrer les modifications" : "Créer le produit"}</button></div>
        </form>
      </section>
      <h2 className="mb-4 text-xl font-black">Catalogue existant <span className="text-sm font-semibold text-muted">({products.length})</span></h2>
      {products.length === 0 ? <section className="rounded-panel border border-line bg-surface p-8 text-center shadow-soft"><p className="font-semibold">Aucun produit enregistré.</p></section> : <div className="grid gap-4 md:grid-cols-2">{products.map((product) => {
        const src = productDisplaySrc(product);
        return <article key={product.id} className="flex flex-col gap-4 rounded-panel border border-line/70 bg-surface p-4 shadow-soft sm:flex-row sm:items-center">
          {src ? <Image src={src} alt="" width={224} height={192} sizes="(max-width: 640px) 100vw, 112px" className="h-24 w-full rounded-xl object-cover sm:w-28" /> : <div aria-hidden="true" className="flex h-24 w-full items-center justify-center rounded-xl bg-cream text-xs text-muted sm:w-28">Sans image</div>}
          <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-black">{product.name}</h3><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${product.active ? "bg-brand/10 text-brand-deep" : "bg-cream text-muted"}`}>{product.active ? "Actif" : "Inactif"}</span></div><p className="mt-1 text-sm text-muted">{categoryNames[product.category]} · {product.price === null ? "Prix sur demande" : `${formatPrice(product.price)}${product.unit ? ` / ${product.unit}` : ""}`}</p>{product.description && <p className="mt-1 line-clamp-2 text-sm text-muted">{product.description}</p>}<div className="mt-3 flex flex-wrap gap-2"><Link href={`/admin/produits?id=${encodeURIComponent(product.id)}#formulaire`} className="rounded-full border border-line px-4 py-2 text-sm font-bold hover:border-brand">Modifier</Link><form action={toggleProductAction}><input type="hidden" name="id" value={product.id} /><button type="submit" className="rounded-full bg-cream px-4 py-2 text-sm font-bold hover:bg-cream-deep">{product.active ? "Désactiver" : "Réactiver"}</button></form>{product.hasUploadedImage && <form action={removeProductImageAction}><input type="hidden" name="id" value={product.id} /><button type="submit" className="rounded-full border border-line px-4 py-2 text-sm font-bold hover:border-red-400">Retirer la photo</button></form>}</div></div>
        </article>;
      })}</div>}
    </main>
  );
}
