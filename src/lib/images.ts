/**
 * Temporary placeholder photography (Unsplash). Each entry is referenced by
 * key so the real ShopCube imagery can be dropped in by editing this file only.
 */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  // Challenges
  ordersChannels: u("photo-1556742049-0cfed4f6a45d"),
  disconnected: u("photo-1556740758-90de374c12ad"),
  teamCoordination: u("photo-1544148103-0773bf10d330"),
  visibility: u("photo-1460925895917-afdab827c52f"),
  // Products
  productPos: "/images/product-pos.jpg",
  productWebsite: "/images/product-website.jpg",
  productKds: "/images/product-kds.jpg",
  productPrinter: "/images/product-printer.jpg",
  productQr: "/images/product-qr.jpg",
  productKiosk: "/images/product-kiosk.jpg",
  productHardware: "/images/product-hardware.jpg",
  productHardwareSunmi: "/images/product-hardware-sunmi.jpg",
  posTerminal: u("photo-1556742111-a301076d9d18"),
  handheld: u("photo-1556740772-1a741367b93e"),
  kitchenDisplay: u("photo-1556910103-1c02745aae4d"),
  tablet: u("photo-1551288049-bebda4e38f71"),
  kiosk: u("photo-1555992336-03a23c7b20ee"),
  cardTerminal: u("photo-1556742502-ec7c0e9f34b1"),
  dashboard: u("photo-1551836022-d5d88e9218df"),
  // Customers
  customerAvatar: u("photo-1494790108377-be9c29b29330", 600),
  latte: u("photo-1541167760496-1628856ab772", 800),
  croissant: u("photo-1555507036-ab1f4038808a", 400),
  // Food & Safety
  kitchenCompliance: "/images/kitchen-compliance.jpg",
  // Payments
  cardTap: u("photo-1556742049-0cfed4f6a45d"),
  onlineCheckout: u("photo-1512428559087-560fa5ceab42"),
  // Growth
  cafeRegular: u("photo-1554118811-1e0d58224f24"),
  // Management
  ownerLaptop: u("photo-1556761175-5973dc0f32e7"),
  marketStall: u("photo-1488459716781-31db52582fe9"),
  supplierProduce: u("photo-1542838132-92c53300491e"),
  // Business types
  restaurant: u("photo-1517248135467-4c7edcad34c4"),
  takeaway: u("photo-1595475207225-428b62bda831"),
  cafe: u("photo-1521017432531-fbd92d768814"),
  bar: u("photo-1470337458703-46ad1756a187"),
  multiLocation: u("photo-1552566626-52f8b828add9"),
  // Support / proof / final
  onboarding: u("photo-1600891964092-4316c288032e"),
  proof: u("photo-1414235077428-338989a2e8c0"),
  finalCta: u("photo-1559339352-11d035aa65de", 2200),
} as const;
