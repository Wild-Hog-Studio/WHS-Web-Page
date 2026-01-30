// src/react-pages/Kodem.tsx
import React, { useEffect, useState } from "react"
import { STORE_PRODUCTS, STORE_DISCOUNT_DEFAULT } from "../utils/storeProducts"

function formatMXN(n: number) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n)
}

function applyDiscount(price: number, pct: number) {
  return Math.round(price * (1 - pct / 100))
}

function openWhatsApp(message: string) {
  const phone = "523334892187" // +52 3334892187
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
  window.open(url, "_blank")
}

const PROMO_STORAGE_KEY = "kodem_promo_seen_v1"
const PROMO_IMAGE_SRC = "/assets/store/PromoCustom.png"

export default function Kodem() {
  const [activeImage, setActiveImage] = useState<string | null>(null)

  // promo (solo 1a vez)
  const [showPromo, setShowPromo] = useState(false)

  // guarda la variante seleccionada por producto
  const [selectedVariant, setSelectedVariant] = useState<Record<string, string>>({})

  const getVariantPrice = (productId: string, variants: any[]) => {
    const chosenId = selectedVariant[productId] ?? variants?.[0]?.id
    const v = variants.find((x) => x.id === chosenId) ?? variants?.[0]
    return { chosenId, variant: v }
  }

  useEffect(() => {
    // solo corre en cliente (Astro + client-only)
    try {
      const seen = window.localStorage.getItem(PROMO_STORAGE_KEY)
      if (!seen) setShowPromo(true)
    } catch {
      // si el browser bloquea storage, no mostramos promo para evitar bugs
      setShowPromo(false)
    }
  }, [])

  const closePromo = () => {
    setShowPromo(false)
    try {
      window.localStorage.setItem(PROMO_STORAGE_KEY, "1")
    } catch {
      // no-op
    }
  }

  return (
    <div className="flex flex-col gap-10 py-6">
      <img
        src="/assets/store/StoreImage.png"
        alt="Bienvenido a la tienda de Kodem de Wild Hog Studio"
        className="w-full max-h-[315px] object-contain mx-auto"
      />

      <section className="mx-auto max-w-3xl text-center">
        <p className="mt-4 text-white/80">
          Contamos con una selección limitada de productos oficiales de Kodem, disponibles mientras duren existencias.
        </p>

        <p className="mt-4 text-white font-medium">
          🎉 <span className="text-yellow-400">Febrero es mes de descuento</span> 🎉
        </p>

        <p className="mt-1 text-white/90">
          El descuento aplica únicamente en productos marcados con{" "}
          <span className="font-semibold text-green-400">-10% Febrero</span>.
        </p>

        <p className="mt-2 text-sm text-white/60">
          Los productos con etiqueta <span className="font-medium text-white">Precio fijo</span> no participan en
          descuento.
        </p>
      {/* DROPDOWN PROMO (colapsable) */}
  <div className="mt-6 text-left">
    <details className="group rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <summary
        className="
          cursor-pointer select-none list-none
          flex items-center justify-between gap-3
          text-sm text-white/90
        "
      >
        <span className="flex items-center gap-2">
          <span className="text-base">🎁</span>
          <span className="font-medium">Ver promoción de cartas especiales</span>
        </span>

        <span className="text-white/60 group-open:rotate-180 transition-transform">▾</span>
      </summary>

      <div className="mt-4">
        <p className="text-xs text-white/60 mb-3">
          Compra mínima: $600 (Travesura Ratunda) / $1,000 (Maya, la Bala Rosada). Solo disponibles en Wild Hog Studio.
        </p>

        <button
          type="button"
          onClick={() => setActiveImage(PROMO_IMAGE_SRC)}
          className="group relative mx-auto block w-full max-w-[520px]"
        >
          <img
            src={PROMO_IMAGE_SRC}
            alt="Promoción de cartas especiales"
            className="
              w-full
              h-[260px]
              object-contain
              rounded-xl
              bg-black/20
              p-3
              border border-white/10
              transition-transform
              group-hover:scale-[1.02]
            "
          />
          <span className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/0 group-hover:bg-black/40 opacity-0 group-hover:opacity-100 transition text-sm text-white">
            Click para ampliar
          </span>
        </button>
      </div>
    </details>
  </div>
</section>

      <section className="w-full">
        <div className="mx-auto max-w-5xl space-y-6">
          {STORE_PRODUCTS.map((p: any) => {
            const hasVariants = Array.isArray(p.variants) && p.variants.length > 0

            // precio base: variante o precio normal
            const variantInfo = hasVariants ? getVariantPrice(p.id, p.variants) : null
            const basePrice = hasVariants ? variantInfo!.variant.priceMXN : p.priceMXN

            // descuento solo si aplica
            const pct = p.noDiscount ? 0 : p.discountPct ?? STORE_DISCOUNT_DEFAULT
            const finalPrice = pct > 0 ? applyDiscount(basePrice, pct) : basePrice

            return (
              <div key={p.id} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-6">
                  <button
                    type="button"
                    onClick={() => setActiveImage(p.imageSrc)}
                    className="group relative mx-auto w-full max-w-[320px]"
                  >
                    <img
                      src={p.imageSrc}
                      alt={p.name}
                      className="
                        w-[320px]
                        h-[320px]
                        object-contain
                        mx-auto
                        bg-black/20
                        rounded-xl
                        p-4
                        transition-transform
                        group-hover:scale-105
                      "
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 opacity-0 group-hover:opacity-100 transition text-sm text-white rounded-xl">
                      Click para ampliar
                    </span>
                  </button>

                  <div className="flex flex-col justify-between">
                    <div>
                      <h2 className="text-xl font-semibold text-white">{p.name}</h2>
                      <p className="mt-3 text-white/80">{p.description}</p>

                      {/* selector de variante */}
                      {hasVariants && (
                        <div className="mt-4">
                          <label className="block text-sm text-white/70 mb-2">Selecciona una opción</label>

                          <select
                            className="w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-white"
                            value={variantInfo!.chosenId}
                            onChange={(e) =>
                              setSelectedVariant((prev) => ({ ...prev, [p.id]: e.target.value }))
                            }
                          >
                            {p.variants.map((v: any) => (
                              <option key={v.id} value={v.id}>
                                {v.label} — {formatMXN(v.priceMXN)}
                              </option>
                            ))}
                          </select>

                          {p.noDiscount && (
                            <p className="mt-2 text-xs text-white/60">
                              Nota: este producto no participa en el descuento de febrero
                            </p>
                          )}
                        </div>
                      )}

                      {/* inventario (si existe) */}
                      {typeof p.inventory === "number" && (
                        <p className="mt-3 text-sm text-white/60">
                          Inventario disponible:{" "}
                          <span className="font-medium text-white">{p.inventory} unidades</span>
                        </p>
                      )}
                    </div>

                    {/* precios */}
                    <div className="mt-4 flex items-end justify-between gap-4">
                      {pct > 0 ? (
                        <span className="text-xs rounded-full bg-yellow-500/10 px-3 py-1 text-yellow-400">
                          -{pct}% Febrero
                        </span>
                      ) : (
                        <span className="text-xs rounded-full bg-white/10 px-3 py-1 text-white/70">
                          Precio fijo
                        </span>
                      )}

                      <div className="flex items-end gap-3">
                        {pct > 0 && (
                          <span className="text-sm text-white/50 line-through tabular-nums">
                            {formatMXN(basePrice)}
                          </span>
                        )}

                        <span className="text-2xl font-semibold text-green-400 tabular-nums">
                          {formatMXN(finalPrice)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* NOTA A PIE */}
      <footer className="mt-12 border-t border-white/10 pt-6">
        <p className="text-center text-xs text-white/60 max-w-4xl mx-auto">
          Las imágenes de los productos fueron tomadas a partir de fotografías reales y posteriormente retocadas con
          apoyo de inteligencia artificial. El producto físico puede presentar ligeras variaciones respecto a las
          imágenes mostradas.
        </p>
      </footer>

      {/* BOTÓN FLOTANTE WHATSAPP (ÚNICO CTA) */}
      <button
        type="button"
        onClick={() =>
          openWhatsApp(
            "Hola, me interesa comprar en la tienda de Kodem (Wild Hog Studio). ¿Me ayudas con disponibilidad y formas de entrega?"
          )
        }
        className="
          fixed bottom-6 right-6 z-40
          rounded-2xl bg-green-600 px-4 py-3 text-white
          shadow-lg hover:bg-green-500 transition
          flex items-center gap-3
        "
      >
        <span className="text-lg">💬</span>
        <span className="leading-tight text-left">
          <span className="block text-sm font-semibold">¿Te interesa?</span>
          <span className="block text-[11px] text-white/90">Ventas solo por WhatsApp</span>
        </span>
      </button>

      {/* MODAL: IMAGEN AMPLIADA DE PRODUCTO */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
          onClick={() => setActiveImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={activeImage} alt="Vista ampliada" className="w-full max-h-[80vh] object-contain mx-auto" />
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              className="absolute top-2 right-2 rounded-full bg-black/70 px-3 py-1 text-white text-sm"
            >
              ✕ Cerrar
            </button>
          </div>
        </div>
      )}

      {/* MODAL: PROMO SOLO LA PRIMERA VEZ */}
      {showPromo && (
        <div
          className="
            fixed inset-0 z-[60]
            flex items-center justify-center
            bg-black/60
            pt-24 pb-6 px-4
          "
          onClick={closePromo}
        >
          <div
            className="
              relative w-full
              max-w-2xl
              rounded-2xl
              bg-transparent
            "
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={PROMO_IMAGE_SRC}
              alt="Promoción"
              className="
                w-full
                max-h-[60vh]
                object-contain
                mx-auto
              "
            />

            <div className="mt-4 flex items-center justify-end">
              <button
                type="button"
                onClick={closePromo}
                className="rounded-xl bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/15 transition"
              >
                Entendido
              </button>
            </div>

            <button
              type="button"
              onClick={closePromo}
              className="absolute -top-2 -right-2 rounded-full bg-black/70 px-3 py-1 text-white text-sm"
              aria-label="Cerrar"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
