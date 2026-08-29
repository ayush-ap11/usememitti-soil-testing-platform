"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  addNewProduct,
  getAdminInventory,
  subscribeAdminStore,
  toggleProductStock,
} from "@/lib/mock/admin-store";
import { Product, ProductCategory, ProductSourceType } from "@/lib/mock/marketplace-data";
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  ToggleLeft,
  ToggleRight,
  Truck,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function MarketplaceSection() {
  const [products, setProducts] = useState<Product[]>(() => {
    if (typeof window !== "undefined") {
      return [...getAdminInventory()];
    }
    return [];
  });
  const [activeSubTab, setActiveSubTab] = useState<"USEME_OWN" | "THIRD_PARTY" | "AFFILIATE">("USEME_OWN");
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [createSuccess, setCreateSuccess] = useState(false);

  // New Product Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState<ProductCategory>("FERTILIZERS");
  const [price, setPrice] = useState("450");
  const [unit, setUnit] = useState("25 kg Bag");
  const [sellerName, setSellerName] = useState("Gramology Agri Direct");
  const [sourceType, setSourceType] = useState<ProductSourceType>("USEME_OWN");
  const [description, setDescription] = useState("");
  const [targetDeficiency, setTargetDeficiency] = useState("Nitrogen Deficiency");

  useEffect(() => {
    const unsub = subscribeAdminStore(() => {
      setProducts([...getAdminInventory()]);
    });
    return unsub;
  }, []);

  const usemeProducts = products.filter((p) => p.source.type === "USEME_OWN");
  const thirdPartyProducts = products.filter((p) => p.source.type === "THIRD_PARTY");
  const affiliateProducts = products.filter((p) => p.source.type === "AFFILIATE");

  const handleToggle = (id: string) => {
    toggleProductStock(id);
    setProducts([...getAdminInventory()]);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    const newProd: Product = {
      id: `prod-${Date.now()}`,
      name,
      category,
      categoryLabel: category.replace("_", " "),
      price: Number(price) || 299,
      unit,
      rating: 4.8,
      reviewCount: 1,
      imageUrl: "/images/products/npk_fertilizer.jpg",
      shortDescription: description || "Certified high grade agricultural input with verified soil benefits.",
      fullDescription: description || "Formulated specifically to address soil test nutrient deficiencies and improve field crop yield.",
      suitableForNutrients: ["nitrogen", "phosphorus"],
      targetDeficiency,
      benefits: ["Certified quality", "Fast crop uptake", "Tested for heavy metal limits"],
      applicationDosage: "Apply as per agronomist recommendation.",
      composition: "Active ingredients: 100% compliant with FCO standards.",
      source: {
        type: sourceType,
        sellerName,
        badgeLabel: sourceType === "USEME_OWN" ? "Sold by Gramology" : `Sold by ${sellerName}`,
        rating: 4.8,
        deliveryEstimate: sourceType === "USEME_OWN" ? "Next Day Delivery" : "2-3 Days",
        verified: true,
      },
      inStock: true,
    };

    addNewProduct(newProd);
    setCreateSuccess(true);
    setTimeout(() => {
      setCreateSuccess(false);
      setCreateModalOpen(false);
      setName("");
      setDescription("");
    }, 1500);
  };

  return (
    <div className="space-y-6 text-[#1F2937]">
      {/* Sub-tab Switcher & Add Product Action */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#E5E4E0] pb-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "USEME", label: "Gramology Direct Inventory", count: usemeProducts.length },
            { id: "THIRD_PARTY", label: "Third-Party Certified Retailers", count: thirdPartyProducts.length },
            { id: "AFFILIATE", label: "Partner Affiliate Catalogs", count: affiliateProducts.length },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                activeSubTab === tab.id
                  ? "bg-[#22C55E] text-white shadow-sm"
                  : "bg-white text-[#4B5563] border border-[#E5E4E0] hover:bg-[#FAF9F6]"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* CREATE PRODUCT BUTTON */}
        <Button
          size="small"
          onClick={() => setCreateModalOpen(true)}
          className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-bold shadow-xs shrink-0"
        >
          <Plus size={15} className="mr-1.5" />
          Add Marketplace Product
        </Button>
      </div>

      {/* 1. GRAMOLOGY DIRECT INVENTORY */}
      {activeSubTab === "USEME_OWN" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#6B7280]">
              Direct inventory fulfilled from Gramology regional warehouse hubs
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E5E4E0] bg-white shadow-sm">
            <table className="w-full text-left text-xs text-[#374151]">
              <thead className="border-b border-[#E5E4E0] bg-[#FAF9F6] text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                <tr>
                  <th className="px-5 py-3.5">Product SKU</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Unit Price</th>
                  <th className="px-5 py-3.5">Prescription Match</th>
                  <th className="px-5 py-3.5">Stock Status</th>
                  <th className="px-5 py-3.5 text-right">Toggle Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F1ED]">
                {usemeProducts.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-[#FAF9F6]">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#E5E4E0] bg-[#FAF9F6]">
                          <Image
                            src={p.imageUrl}
                            alt={p.name}
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-[#1F2937]">{p.name}</p>
                          <p className="text-[11px] text-[#6B7280]">Unit: {p.unit}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#4B5563]">
                      {p.categoryLabel}
                    </td>
                    <td className="px-5 py-4 font-mono font-bold text-[#16A34A]">
                      ₹{p.price}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-md bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#16A34A] border border-[#86EFAC]">
                        {p.targetDeficiency}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          p.inStock
                            ? "bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC]"
                            : "bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]"
                        }`}
                      >
                        {p.inStock ? "In Stock" : "Out of Stock"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleToggle(p.id)}
                        className="text-[#6B7280] hover:text-[#1F2937]"
                      >
                        {p.inStock ? (
                          <ToggleRight size={26} className="text-[#16A34A]" />
                        ) : (
                          <ToggleLeft size={26} className="text-[#9CA3AF]" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. THIRD PARTY RETAILERS */}
      {activeSubTab === "THIRD_PARTY" && (
        <div className="space-y-4">
          <p className="text-xs text-[#6B7280]">
            Local certified distributors and Krishi Seva Kendra partners (Merchant Fulfilled)
          </p>

          <div className="overflow-hidden rounded-2xl border border-[#E5E4E0] bg-white shadow-sm">
            <table className="w-full text-left text-xs text-[#374151]">
              <thead className="border-b border-[#E5E4E0] bg-[#FAF9F6] text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                <tr>
                  <th className="px-5 py-3.5">Product SKU</th>
                  <th className="px-5 py-3.5">Merchant / Store</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5">Delivery SLA</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F1ED]">
                {thirdPartyProducts.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-[#FAF9F6]">
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#1F2937]">{p.name}</p>
                      <p className="text-[11px] text-[#6B7280]">{p.unit}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#0369A1]">{p.source.sellerName}</p>
                      <p className="text-[10px] text-[#6B7280]">Verified Retailer</p>
                    </td>
                    <td className="px-5 py-4 font-mono font-bold text-[#16A34A]">
                      ₹{p.price}
                    </td>
                    <td className="px-5 py-4 text-[#6B7280]">
                      {p.source.deliveryEstimate}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#16A34A] border border-[#86EFAC]">
                        Certified
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. AFFILIATE PARTNER CATALOGS */}
      {activeSubTab === "AFFILIATE" && (
        <div className="space-y-4">
          <p className="text-xs text-[#6B7280]">
            External affiliate e-commerce links (AgroStar, BigHaat, Amazon India)
          </p>

          <div className="overflow-hidden rounded-2xl border border-[#E5E4E0] bg-white shadow-sm">
            <table className="w-full text-left text-xs text-[#374151]">
              <thead className="border-b border-[#E5E4E0] bg-[#FAF9F6] text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                <tr>
                  <th className="px-5 py-3.5">Product</th>
                  <th className="px-5 py-3.5">Partner Platform</th>
                  <th className="px-5 py-3.5">Referral Tag</th>
                  <th className="px-5 py-3.5">Target Deficiency</th>
                  <th className="px-5 py-3.5 text-right">Destination</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F1ED]">
                {affiliateProducts.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-[#FAF9F6]">
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#1F2937]">{p.name}</p>
                      <p className="text-[11px] text-[#6B7280]">Unit: {p.unit} • ₹{p.price}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-md bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-bold text-[#B45309] border border-[#FDE68A]">
                        {p.source.partnerName ?? p.source.sellerName}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-mono text-[11px] text-[#6B7280]">
                      usememitti_aff_ref
                    </td>
                    <td className="px-5 py-4 text-[#4B5563]">
                      {p.targetDeficiency}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <a
                        href={p.source.partnerUrl || "#"}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0284C7] hover:underline"
                      >
                        <span>Visit Store</span>
                        <ExternalLink size={13} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- CREATE PRODUCT MODAL --- */}
      {createModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in"
          onClick={() => setCreateModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-lg w-full overflow-y-auto rounded-3xl border border-[#E5E4E0] bg-white p-6 text-[#1F2937] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCreateModalOpen(false)}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F1ED] text-[#6B7280] hover:bg-[#E5E4E0]"
            >
              <X size={16} />
            </button>

            <h3 className="text-xl font-black text-[#1F2937]">
              Add New Marketplace Product
            </h3>
            <p className="mt-1 text-xs text-[#6B7280]">
              Publish a new agri-input to farmer recommendations and shop catalog
            </p>

            {createSuccess ? (
              <div className="my-6 flex flex-col items-center justify-center rounded-2xl bg-[#DCFCE7] p-6 text-center text-[#16A34A] border border-[#86EFAC]">
                <CheckCircle2 size={36} />
                <p className="mt-2 text-sm font-bold">Product Added to Catalog!</p>
                <p className="text-xs text-[#15803D]">
                  Now visible to farmers on the marketplace
                </p>
              </div>
            ) : (
              <form onSubmit={handleCreateProduct} className="mt-5 space-y-4">
                <div>
                  <label className="text-xs font-bold text-[#374151]">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Bio-Potash Granules"
                    className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-[#374151]">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:outline-none"
                    >
                      <option value="FERTILIZERS">Fertilizers & Nutrients</option>
                      <option value="SOIL_AMENDMENTS">Soil Amendments & Compost</option>
                      <option value="SEEDS">Certified Seeds</option>
                      <option value="EQUIPMENT">Tools & Equipment</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#374151]">
                      Channel / Source
                    </label>
                    <select
                      value={sourceType}
                      onChange={(e) => {
                        const val = e.target.value as ProductSourceType;
                        setSourceType(val);
                        if (val === "USEME_OWN") setSellerName("Gramology Agri Direct");
                        else if (val === "THIRD_PARTY") setSellerName("Kisan Seva Kendra");
                        else setSellerName("AgroStar India");
                      }}
                      className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:outline-none"
                    >
                      <option value="USEME_OWN">Gramology Direct Fulfillment</option>
                      <option value="THIRD_PARTY">Local Retailer Partner</option>
                      <option value="AFFILIATE">Affiliate External Link</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-[#374151]">
                      Price (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="450"
                      className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#374151]">
                      Packaging Unit
                    </label>
                    <input
                      type="text"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      placeholder="50 kg Bag / 1L Bottle"
                      className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#374151]">
                    Target Soil Deficiency / Match
                  </label>
                  <input
                    type="text"
                    value={targetDeficiency}
                    onChange={(e) => setTargetDeficiency(e.target.value)}
                    placeholder="e.g. Potassium Deficit & Alkaline Soil"
                    className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#374151]">
                    Short Agronomic Description
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide dosage and key crop health benefits..."
                    className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    size="large"
                    fullWidth
                    className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-bold shadow-md shadow-[#22C55E]/20"
                  >
                    Publish Product to Marketplace
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
