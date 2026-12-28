import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Smartphone,
  Headphones,
  Watch,
  Cable,
  Laptop,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  Heart,
} from "lucide-react";
import logo from "@/assets/logo.jpg";
import heroImg from "@/assets/cat-audio.jpg";
import iphone17ProMaxImg from "@/assets/hero-gadgets.jpg";
import catSmartphones from "@/assets/cat-smartphones.jpg";
import catAudio from "@/assets/cat-audio.jpg";
import catSmartwatch from "@/assets/cat-smartwatch.jpg";
import catAccessories from "@/assets/cat-accessories.jpg";
import catLaptops from "@/assets/cat-laptops.jpg";
import catBundles from "@/assets/cat-bundles.jpg";
import brandTecno from "@/assets/brand-tecno.webp";
import brandInfinix from "@/assets/brand-infinix.jpg";
import brandXiaomi from "@/assets/brand-xiaomi.jpg";
import brandHp from "@/assets/brand-hp.jpg";
import brandAsus from "@/assets/brand-asus.webp";
import brandJbl from "@/assets/brand-jbl.png";
import pIphonePink from "@/assets/p-iphone-pro.jpg";
import pIphoneWhite from "@/assets/p-iphone-standard.jpg";
import pIphoneGreen from "@/assets/p-iphone-14-pro.jpg";
import pIphoneDeepBlue from "@/assets/p-iphone-13.jpg";
import pIphoneNatural from "@/assets/p-iphone-se.jpg";
import pIphoneLightGreen from "@/assets/p-iphone-light-green.jpg";
import pIphoneUnboxed from "@/assets/p-iphone-unboxed.jpg";
import pMacbook from "@/assets/p-macbook.jpg";
import pDellXps from "@/assets/p-dell-xps.jpg";
import pLenovoThinkpad from "@/assets/p-lenovo-thinkpad.jpg";
import pEarpods from "@/assets/p-airpods.jpg";
import pAirpodsMax from "@/assets/p-airpods-max.jpg";
import pAirpods4 from "@/assets/p-airpods-3.jpg";
import pGalaxySUltra from "@/assets/p-galaxy-s24-ultra.jpg";
import pGalaxyFold from "@/assets/p-galaxy-fold.jpg";
import pBatteryPack from "@/assets/p-battery-pack.jpg";
import pChargeCable from "@/assets/p-charge-cable.jpg";

const WHATSAPP_NUMBER = "254754730364";
const CALL_NUMBER = "0752555017";
const EMAIL = "happyelvis24@icloud.com";
const LOCATION = "New Pioneer Mall PA85";

const wa = (product?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    product
      ? `Hi Happy Gadgets! I'd like to inquire about: ${product}`
      : "Hi Happy Gadgets! I'd like to make an order.",
  )}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Gadgets — A smile in every click" },
      {
        name: "description",
        content:
          "Happy Gadgets — smartphones, audio, smartwatches, accessories & smart home devices at New Pioneer Mall PA85. Chat on WhatsApp for instant orders.",
      },
      { property: "og:title", content: "Happy Gadgets — A smile in every click" },
      {
        property: "og:description",
        content:
          "Modern gadget store at New Pioneer Mall PA85. Smartphones, audio, smartwatches, accessories & smart home. Order via WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

type Category = {
  title: string;
  desc: string;
  image: string;
  tag: string;
  icon: typeof Smartphone;
};

const categories: Category[] = [
  {
    title: "Smartphones",
    desc: "Latest flagships and everyday performers from top brands.",
    image: catSmartphones,
    tag: "New arrivals",
    icon: Smartphone,
  },
  {
    title: "Audio & Headphones",
    desc: "Wireless earbuds, over-ear headphones and portable speakers.",
    image: catAudio,
    tag: "Best sellers",
    icon: Headphones,
  },
  {
    title: "Smartwatches",
    desc: "Track fitness, sleep and notifications with style.",
    image: catSmartwatch,
    tag: "Trending",
    icon: Watch,
  },
  {
    title: "Accessories",
    desc: "Chargers, cables, power banks, cases and more essentials.",
    image: catAccessories,
    tag: "Everyday",
    icon: Cable,
  },
  {
    title: "Laptops",
    desc: "MacBooks, ultrabooks and business laptops for work and play.",
    image: catLaptops,
    tag: "Power up",
    icon: Laptop,
  },
  {
    title: "Curated Bundles",
    desc: "Hand-picked combos at friendly inquiry prices — just ask.",
    image: catBundles,
    tag: "Ask us",
    icon: Sparkles,
  },
];

type Featured = {
  name: string;
  category: string;
  desc: string;
  image: string;
  badge?: string;
};

const featured: Featured[] = [
  {
    name: "iPhone 17 Pro Max",
    category: "iPhone",
    desc: "Titanium design, pro camera system and all-day battery.",
    image: iphone17ProMaxImg,
    badge: "Flagship",
  },
  {
    name: "iPhone 17 Air",
    category: "iPhone",
    desc: "Ultra-thin titanium design with all-day battery life.",
    image: catSmartphones,
    badge: "New",
  },
  {
    name: "iPhone 13",
    category: "iPhone",
    desc: "Sleek pink finish with a pro-grade dual camera system.",
    image: pIphonePink,
    badge: "Flagship",
  },
  {
    name: "iPhone 17 Air",
    category: "iPhone",
    desc: "Everyday iPhone with a clean white finish and USB-C.",
    image: pIphoneWhite,
    badge: "Popular",
  },
  {
    name: "iPhone 17",
    category: "iPhone",
    desc: "Fresh green colourway with the latest camera hardware.",
    image: pIphoneGreen,
  },
  {
    name: "iPhone 16",
    category: "iPhone",
    desc: "Rich blue finish with a vibrant OLED display.",
    image: pIphoneDeepBlue,
  },
  {
    name: "iPhone 17 Pro Max",
    category: "iPhone",
    desc: "Compact, powerful and wallet-friendly.",
    image: pIphoneNatural,
    badge: "Value",
  },
  {
    name: "iPhone 15 Plus",
    category: "iPhone",
    desc: "Soft green tone with all-day battery life.",
    image: pIphoneLightGreen,
  },
  {
    name: "iPhone 15 Plus",
    category: "iPhone",
    desc: "Ships boxed with a fast-charge USB-C cable included.",
    image: pIphoneUnboxed,
  },
  {
    name: "Samsung Galaxy S26 Ultra",
    category: "Samsung",
    desc: "Flagship camera system, S Pen and titanium frame.",
    image: pGalaxySUltra,
    badge: "Flagship",
  },
  {
    name: "Samsung Galaxy Z Fold",
    category: "Samsung",
    desc: "Foldable multitasking powerhouse.",
    image: pGalaxyFold,
    badge: "Foldable",
  },
  {
    name: "MacBook Neo",
    category: "Laptops",
    desc: "Apple silicon speed with all-day battery.",
    image: pMacbook,
    badge: "New",
  },
  {
    name: "Dell XPS",
    category: "Laptops",
    desc: "Premium ultrabook with edge-to-edge display.",
    image: pDellXps,
  },
  {
    name: "Lenovo ThinkPad",
    category: "Laptops",
    desc: "Business-grade reliability and legendary keyboard.",
    image: pLenovoThinkpad,
  },
  {
    name: "Windows Laptop",
    category: "Laptops",
    desc: "Sleek, everyday performer for work and study.",
    image: catLaptops,
  },
  {
    name: "AirPods 4",
    category: "Audio",
    desc: "The latest generation of AirPods with adaptive audio.",
    image: pAirpods4,
    badge: "Best seller",
  },
  {
    name: "AirPods Max",
    category: "Audio",
    desc: "Over-ear premium sound with spatial audio.",
    image: pAirpodsMax,
  },
  {
    name: "EarPods USB-C",
    category: "Audio",
    desc: "Everyday wired earphones with a USB-C connector.",
    image: pEarpods,
  },
  {
    name: "MagSafe Battery Pack",
    category: "Accessories",
    desc: "Magnetic wireless battery pack for on-the-go charging.",
    image: pBatteryPack,
  },
  {
    name: "USB-C Charge Cable",
    category: "Accessories",
    desc: "60W fast-charge cable, braided and durable.",
    image: pChargeCable,
  },
  {
    name: "Premium Phone Cases",
    category: "Accessories",
    desc: "Leather cases with wristlet in a range of colours.",
    image: catAccessories,
  },
  {
    name: "Smartwatches",
    category: "Wearables",
    desc: "Health, fitness and notifications on your wrist.",
    image: catSmartwatch,
  },
];

function Landing() {
  return (
    <div className="min-h-screen bg-white text-black">
      <TopBar />
      <Header />
      <Hero />
      <PromoStrip />
      <Perks />
      <Catalog />
      <BrandDirectory />
      <FeaturedProducts />
      <ContactBanner />
      <Footer />
    </div>
  );
}
function TopBar() {
  return (
    <div className="hidden bg-black text-primary-foreground md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 text-xs">
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> {LOCATION}
          </span>
          <a href={`tel:${CALL_NUMBER}`} className="flex items-center gap-1.5 hover:opacity-90">
            <Phone className="h-3.5 w-3.5" /> {CALL_NUMBER}
          </a>
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-1.5 hover:opacity-90">
            <Mail className="h-3.5 w-3.5" /> {EMAIL}
          </a>
        </div>
        <span className="font-medium">A smile in every click ✨</span>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <a href="#home" className="flex items-center gap-3">
          <div className="h-12 w-12 overflow-hidden rounded-xl border border-neutral-200">
            <img src={logo} alt="Happy Gadgets" className="h-full w-full object-cover" />
          </div>
          <div>
            <div className="font-display text-xl font-bold tracking-tight text-black">Happy Gadgets</div>
            <div className="text-xs tracking-wide text-neutral-500">A smile in every click</div>
          </div>
        </a>

        <nav className="hidden items-center gap-9 text-sm font-medium md:flex">
          <a href="#home" className="text-black transition hover:text-neutral-500">Home</a>
          <a href="#products" className="text-neutral-500 transition hover:text-black">Products</a>
          <a href="#about" className="text-neutral-500 transition hover:text-black">About Us</a>
          <a href="#contact" className="text-neutral-500 transition hover:text-black">Contact</a>
        </nav>

        <a
          href={wa()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-[var(--whatsapp)] px-5 py-3 text-sm font-semibold text-[var(--whatsapp-foreground)] transition hover:brightness-110 md:inline-flex"
        >
          <MessageCircle className="h-4 w-4" /> Chat with us
        </a>

        <a
          href={wa()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="grid h-11 w-11 place-items-center rounded-full bg-[var(--whatsapp)] text-[var(--whatsapp-foreground)] md:hidden"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#f4f3f0]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-6 py-12 md:grid-cols-[0.9fr_1.1fr] md:px-12 md:py-20 lg:px-20">
        <div className="relative z-10 py-5 md:py-12">
          <p className="mb-8 text-xs font-bold uppercase tracking-[0.28em] text-neutral-500">
            THE FUTURE, IN YOUR HANDS
          </p>
          <h1 className="max-w-2xl font-display text-6xl font-bold leading-[0.94] tracking-[-0.06em] sm:text-7xl lg:text-[100px]">
            Gadgets.<br />
            <span className="text-neutral-400">Made</span><br />
            better.
          </h1>
          <p className="mt-8 max-w-md text-base leading-8 text-neutral-600 md:text-lg">
            Discover the technology you love. From everyday essentials to the devices that move you forward.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#products" className="inline-flex items-center gap-4 bg-black px-7 py-4 text-sm font-semibold text-white transition hover:bg-neutral-700">
              Explore collection <ArrowRight className="h-4 w-4" />
            </a>
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold underline underline-offset-4 transition hover:text-neutral-500">
              Talk to our team
            </a>
          </div>
          <div className="mt-14 flex items-center gap-4 border-t border-neutral-300 pt-6">
            <span className="text-3xl font-bold tracking-tight">01</span>
            <p className="max-w-[190px] text-xs leading-5 text-neutral-500">
              Your destination for modern technology and everyday essentials.
            </p>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -right-5 -top-5 hidden h-32 w-32 border border-neutral-300 md:block" />
          <div className="relative overflow-hidden bg-neutral-200">
            <img src={heroImg} alt="Discover the Happy Gadgets collection" className="h-[390px] w-full object-cover sm:h-[520px] lg:h-[650px]" />
          </div>
          <div className="absolute bottom-5 left-5 bg-white px-5 py-4 shadow-lg sm:bottom-8 sm:left-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Discover</p>
            <p className="mt-1 text-lg font-bold">Your next upgrade.</p>
          </div>
          <div className="absolute right-0 top-0 bg-black px-5 py-4 text-white sm:px-7 sm:py-6">
            <Sparkles className="h-5 w-5" />
          </div>
        </div>
      </div>
    </section>
  );
}
function PromoStrip() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 px-6 py-8 sm:flex-row sm:items-center md:px-12 lg:px-20">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-400">THE HAPPY GADGETS EXPERIENCE</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">Good technology. Great feeling.</h2>
        </div>
        <a href={wa()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 self-start border border-white/40 px-5 py-3 text-sm font-semibold transition hover:bg-white hover:text-black sm:self-center">
          Ask about today's offers <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

function Perks() {
  const items = [
    { icon: ShieldCheck, title: "Quality you can trust", desc: "Carefully selected gadgets." },
    { icon: MessageCircle, title: "Personal assistance", desc: "Talk to us before you buy." },
    { icon: Truck, title: "Convenient delivery", desc: "Ask about delivery and pickup." },
    { icon: Heart, title: "Service with a smile", desc: "A better shopping experience." },
  ];
  return (
    <section id="about" className="border-b border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 md:px-12 lg:px-20">
        {items.map((item, i) => (
          <div key={item.title} className="flex gap-4">
            <span className="text-xs font-bold text-neutral-300">0{i + 1}</span>
            <div>
              <item.icon className="mb-4 h-5 w-5" />
              <h3 className="text-sm font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
function Catalog() {
  return (
    <section id="products" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-400">FIND YOUR NEXT FAVOURITE</p>
            <h2 className="mt-4 font-display text-5xl font-bold tracking-[-0.05em] sm:text-6xl">Explore the<br />collection.</h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-neutral-500">
            From powerful devices to the little things that make everyday life easier. Find your kind of technology.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <a key={c.title} href={wa(c.title)} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden bg-neutral-100">
              <div className="relative aspect-[5/4] overflow-hidden">
                <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <span className="absolute left-5 top-5 border border-white/60 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white">{c.tag}</span>
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 sm:p-7">
                  <div className="max-w-[80%] text-white">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/70">0{i + 1} / 06</p>
                    <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{c.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-white/75">{c.desc}</p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-black transition group-hover:bg-black group-hover:text-white">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandDirectory() {
  const brands = [
    { name: "Apple", note: "iPhone, MacBook & more", image: pIphoneLightGreen },
    { name: "Samsung", note: "Galaxy phones & devices", image: pGalaxySUltra },
    { name: "TECNO", note: "Camon, Spark & Phantom", image: brandTecno },
    { name: "Infinix", note: "NOTE, HOT & ZERO", image: brandInfinix },
    { name: "Xiaomi", note: "Redmi & Xiaomi devices", image: brandXiaomi },
    { name: "HP", note: "Laptops & computers", image: brandHp },
    { name: "ASUS", note: "Laptops & accessories", image: brandAsus },
    { name: "Dell", note: "XPS & business laptops", image: pDellXps },
    { name: "Lenovo", note: "ThinkPad & more", image: pLenovoThinkpad },
    { name: "JBL", note: "Speakers & headphones", image: brandJbl },
  ];

  return (
    <section className="border-y border-neutral-200 bg-[#f7f7f5] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-400">
              SHOP YOUR FAVOURITES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.05em] sm:text-6xl">
              Shop by brand.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-neutral-500">
            Explore popular technology brands. Find something you love and
            chat with us on WhatsApp for availability.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {brands.map((brand, i) => (
            <a
              key={brand.name}
              href={wa(brand.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-black hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                <img
                  src={brand.image}
                  alt={`${brand.name} products`}
                  loading="lazy"
                  className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 text-[9px] font-bold tracking-widest text-neutral-400">
                  0{i + 1}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 p-4">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold">{brand.name}</h3>
                  <p className="mt-1 truncate text-[10px] text-neutral-500">
                    {brand.note}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filters = ["All", "iPhone", "Samsung", "Laptops", "Audio", "Accessories", "Wearables"];

  const filteredProducts = featured.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const term = search.trim().toLowerCase();
    const matchesSearch =
      !term ||
      p.name.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term) ||
      p.desc.toLowerCase().includes(term);

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="featured" className="bg-[#f4f3f0] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <div className="flex flex-col justify-between gap-6 border-b border-neutral-300 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-400">A CLOSER LOOK</p>
            <h2 className="mt-4 font-display text-5xl font-bold tracking-[-0.05em] sm:text-6xl">The edit.</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-neutral-500">
              A selection of gadgets worth getting excited about. Enquire with us for availability and pricing.
            </p>
          </div>
          <a href={wa()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-sm font-bold underline underline-offset-4">
            View with our team <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 space-y-6">
          <div className="relative">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search gadgets, brands or products..."
              aria-label="Search products"
              className="w-full border border-neutral-300 bg-white px-5 py-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-black"
            />
            <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-neutral-400">
              <Smartphone className="h-5 w-5" />
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`border px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider transition ${
                  activeCategory === category
                    ? "border-black bg-black text-white"
                    : "border-neutral-300 bg-transparent text-neutral-600 hover:border-black hover:text-black"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between border-b border-neutral-300 pb-3">
            <p className="text-xs text-neutral-500">
              Showing <span className="font-bold text-black">{filteredProducts.length}</span> of {featured.length} products
            </p>
            {(search || activeCategory !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="text-xs font-bold underline underline-offset-4"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((p, i) => (
              <a key={`${p.name}-${p.image}`} href={wa(p.name)} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative overflow-hidden bg-white">
                  <div className="aspect-square p-5 sm:p-7">
                    <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-contain transition duration-700 group-hover:scale-105" />
                  </div>
                  <span className="absolute left-4 top-4 text-[9px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {p.badge && <span className="absolute bottom-4 left-4 bg-black px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-white">{p.badge}</span>}
                  <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white text-black shadow-sm transition group-hover:bg-black group-hover:text-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="border-b border-neutral-300 py-5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-400">{p.category}</p>
                  <h3 className="mt-2 font-display text-lg font-bold">{p.name}</h3>
                  <p className="mt-2 min-h-10 text-xs leading-5 text-neutral-500">{p.desc}</p>
                  <p className="mt-4 text-xs font-bold">Enquire for price →</p>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <h3 className="font-display text-2xl font-bold">No gadgets found.</h3>
            <p className="mt-3 text-sm text-neutral-500">Try another search or select a different category.</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-6 bg-black px-6 py-3 text-xs font-bold uppercase tracking-wider text-white"
            >
              View all products
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
function ContactBanner() {
  return (
    <section id="contact" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <div className="grid overflow-hidden bg-black text-white md:grid-cols-2">
          <div className="flex flex-col justify-center px-7 py-14 sm:px-12 md:px-16 md:py-20">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-400">LET'S TALK TECHNOLOGY</p>
            <h2 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-[-0.05em] sm:text-6xl">Need a little help choosing?</h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-neutral-300">
              Ask us about products, availability, prices or visiting our shop at {LOCATION}. We're happy to help.
            </p>
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="mt-9 inline-flex w-fit items-center gap-3 bg-white px-6 py-4 text-sm font-bold text-black transition hover:bg-neutral-200">
              <MessageCircle className="h-5 w-5" /> Chat with Happy Gadgets <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid grid-cols-1 content-center gap-0 bg-neutral-900 p-7 sm:grid-cols-2 sm:p-10">
            <div className="border-b border-white/15 p-5 sm:border-r">
              <MapPin className="mb-5 h-5 w-5 text-neutral-400" />
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-500">FIND US</p>
              <p className="mt-2 text-sm font-semibold">{LOCATION}</p>
            </div>
            <div className="border-b border-white/15 p-5">
              <MessageCircle className="mb-5 h-5 w-5 text-neutral-400" />
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-500">WHATSAPP</p>
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm font-semibold hover:underline">0754 730 364</a>
            </div>
            <div className="p-5 sm:border-r">
              <Phone className="mb-5 h-5 w-5 text-neutral-400" />
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-500">CALL US</p>
              <a href={`tel:${CALL_NUMBER}`} className="mt-2 block text-sm font-semibold hover:underline">{CALL_NUMBER}</a>
            </div>
            <div className="p-5">
              <Mail className="mb-5 h-5 w-5 text-neutral-400" />
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-500">EMAIL</p>
              <a href={`mailto:${EMAIL}`} className="mt-2 block break-all text-sm font-semibold hover:underline">{EMAIL}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function InfoCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex h-full items-start gap-3 rounded-xl border border-white/15 bg-white/5 p-5 transition hover:bg-white/10">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/10">
        <Icon className="h-5 w-5 text-white" />
      </div>
      <div className="min-w-0">
        <div className="text-xs font-medium uppercase tracking-wider text-neutral-400">{label}</div>
        <div className="mt-1 break-words text-sm font-semibold text-white">{value}</div>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {content}
    </a>
  ) : content;
}
function Footer() {
  return (
    <footer className="bg-[#f4f3f0]">
      <div className="mx-auto max-w-[1440px] px-6 py-14 md:px-12 lg:px-20">
        <div className="grid gap-12 border-b border-neutral-300 pb-12 md:grid-cols-[1.4fr_0.7fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden bg-white">
                <img src={logo} alt="Happy Gadgets" className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="font-display text-xl font-bold">Happy Gadgets</p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">A smile in every click</p>
              </div>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-7 text-neutral-500">
              Technology for the way you live, work and connect. Visit us at {LOCATION}.
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Explore</p>
            <ul className="mt-5 space-y-3 text-sm text-neutral-500">
              <li><a href="#home" className="hover:text-black">Home</a></li>
              <li><a href="#products" className="hover:text-black">Categories</a></li>
              <li><a href="#featured" className="hover:text-black">Featured products</a></li>
              <li><a href="#about" className="hover:text-black">About us</a></li>
              <li><a href="#contact" className="hover:text-black">Contact</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Get in touch</p>
            <ul className="mt-5 space-y-4 text-sm text-neutral-500">
              <li className="flex gap-3"><MapPin className="h-4 w-4 shrink-0 text-black" />{LOCATION}</li>
              <li><a href={wa()} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-black"><MessageCircle className="h-4 w-4 text-black" /> WhatsApp 0754 730 364</a></li>
              <li><a href={`tel:${CALL_NUMBER}`} className="flex gap-3 hover:text-black"><Phone className="h-4 w-4 text-black" />{CALL_NUMBER}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="flex gap-3 hover:text-black"><Mail className="h-4 w-4 text-black" />{EMAIL}</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-neutral-400 sm:flex-row">
          <span>© {new Date().getFullYear()} Happy Gadgets. All rights reserved.</span>
          <a href="#home" className="font-semibold text-black hover:underline">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
