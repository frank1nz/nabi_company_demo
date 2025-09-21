'use client';

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ShoppingBasket, Info, MapPin, Phone, Mail, LineChart, ExternalLink, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

// ——————————————————————————————————————————————
// Apple‑inspired Landing (single page, multi‑section)
// Sections: Home, About, Products, How to Order, Contact
// Notes: No checkout — product cards open an insight modal.
// ——————————————————————————————————————————————

// ---- Product type เพื่อแก้ TS error ----
type Product = {
id: string;
name: string;
tagline: string;
image: string;
highlights: string[];
insight: {
tasting: string;
ingredients: string;
origin: string;
serve: string;
};
};

// Demo product data — replace with real content
const PRODUCTS = [
  {
    id: "nabi-classic",
    name: "Nabi Classic",
    tagline: "Signature craft spirit",
    image: "https://images.unsplash.com/photo-1541976076758-347942db1970?q=80&w=1600&auto=format&fit=crop",
    highlights: ["40% ABV", "Thai botanicals", "Small-batch"],
    insight: {
      tasting: "Citrus peel, floral nose, clean finish.",
      ingredients: "Rice spirit base, lemongrass, makrut lime, coriander seed.",
      origin: "Chiang Rai, Thailand",
      serve: "Neat or with tonic over a large cube.",
    },
  },
  {
    id: "nabi-reserve",
    name: "Nabi Reserve",
    tagline: "Aged in Thai oak",
    image: "https://images.unsplash.com/photo-1546074177-ffdda98d214f?q=80&w=1600&auto=format&fit=crop",
    highlights: ["45% ABV", "Thai oak rested", "Vanilla & spice"],
    insight: {
      tasting: "Vanilla, toasted coconut, hint of pepper.",
      ingredients: "Rice spirit aged with Thai oak staves.",
      origin: "Chiang Rai, Thailand",
      serve: "Old Fashioned twist with palm sugar.",
    },
  },
  {
    id: "nabi-citrus",
    name: "Nabi Citrus",
    tagline: "Bright & zesty infusion",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=1600&auto=format&fit=crop",
    highlights: ["38% ABV", "Makrut & yuzu", "Summer-ready"],
    insight: {
      tasting: "Sharp citrus burst, soft herbal tail.",
      ingredients: "Makrut lime, yuzu peel, pandan.",
      origin: "Chiang Rai, Thailand",
      serve: "Highball with soda, garnish lime leaf.",
    },
  },
];

const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>{children}</section>
);

const NavLink = ({ href, label }) => (
  <a href={href} className="px-3 py-2 text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors">
    {label}
  </a>
);

const useScrollTo = () => {
  return (id:string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
};

export default function AppleStyleLanding() {
  const scrollTo = useScrollTo();

  const [open, setOpen] = useState(false);
const [active, setActive] = useState<Product | null>(null);


const openModal = (product: Product) => {
setActive(product);
setOpen(true);
};

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* ——— NAVBAR ——— */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b">
        <nav className="max-w-6xl mx-auto flex items-center justify-between h-14 px-4 sm:px-6 lg:px-8">
          <button onClick={() => scrollTo('#home')} className="font-semibold tracking-tight text-lg">
            Nabi Spirits
          </button>
          <div className="hidden md:flex items-center">
            <NavLink href="#home" label="Home" />
            <NavLink href="#about" label="About" />
            <NavLink href="#products" label="Product" />
            <NavLink href="#howto" label="How to order" />
            <NavLink href="#contact" label="Contact" />
          </div>
          <div className="md:hidden" />
        </nav>
      </header>

      {/* ——— HERO / HOME ——— */}
      <div id="home" className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-semibold tracking-tight"
          >
            Spirit of Thailand.
            <br className="hidden md:block" /> Taste of the World.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl"
          >
            We craft modern Thai spirits with obsessive attention to detail—clean design, pure flavor, and a finish
            that lingers. Learn our story, explore our range, then see how to order.
          </motion.p>
          <div className="mt-8 flex items-center gap-3">
            <Button size="lg" onClick={() => scrollTo('#products')}>
              Explore Products <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
            <Button size="lg" variant="ghost" onClick={() => scrollTo('#about')}>Our Story</Button>
          </div>
        </div>
        {/* glossy banner */}
        <div className="h-[36vh] md:h-[48vh] bg-gradient-to-b from-muted/30 to-transparent" />
      </div>

      {/* ——— ABOUT ——— */}
      <Section id="about" className="py-20">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">About Nabi Spirits Co., Ltd.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              We are an independent craft distillery based in Chiang Rai, Thailand. Our focus is premium rice‑based
              spirits infused with local botanicals. From sourcing to small‑batch production, we maintain strict
              quality control to deliver a clean, modern profile in every bottle.
            </p>
            <div className="mt-6 grid gap-3">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 mt-0.5" />
                <p className="text-sm md:text-base"><span className="font-medium">What we do:</span> R&D, distillation, infusion, barrel finishing, sensory & QA.</p>
              </div>
              <div className="flex items-start gap-3">
                <LineChart className="h-5 w-5 mt-0.5" />
                <p className="text-sm md:text-base"><span className="font-medium">Scope we can do:</span> White‑label production, collaboration batches, export compliance support.</p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5" />
                <p className="text-sm md:text-base"><span className="font-medium">Address:</span> 99 Moo 9, Mueang Chiang Rai, Chiang Rai 57000, Thailand</p>
              </div>
            </div>
          </div>
          <Card className="overflow-hidden border-muted/60">
            <img
              src="https://images.unsplash.com/photo-1582837611539-6b9bca4b317b?q=80&w=1600&auto=format&fit=crop"
              alt="Distillery"
              className="w-full h-64 md:h-80 object-cover"
            />
            <CardHeader>
              <CardTitle className="text-xl">Design‑first. Flavor‑obsessed.</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Minimal packaging, maximal quality. Inspired by Apple’s aesthetic: clarity, restraint, and precision.
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* ——— PRODUCTS ——— */}
      <Section id="products" className="py-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Products</h2>
          <p className="text-sm text-muted-foreground">Showcase only • Not available to buy here</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Card key={p.id} className="group overflow-hidden border-muted/60">
              <div className="relative">
                <img src={p.image} alt={p.name} className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-background/0 to-transparent" />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center justify-between gap-2">
                  <span>{p.name}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <p className="text-sm text-muted-foreground">{p.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.highlights.map((h) => (
                    <Badge key={h} variant="secondary">{h}</Badge>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3">
                  <Button className="w-full" variant="default" onClick={() => openModal(p)}>
                    View insights
                  </Button>
                  <Button className="w-full" variant="outline" onClick={() => document.querySelector('#howto')?.scrollIntoView({behavior:'smooth'})}>
                    How to order
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* ——— HOW TO ORDER ——— */}
      <Section id="howto" className="py-20">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">How to order</h2>
          <p className="mt-2 text-muted-foreground">Simple steps to place an order via LINE or email.</p>
        </div>
        <ol className="grid md:grid-cols-3 gap-6">
          <li className="rounded-2xl border bg-card p-6">
            <div className="text-sm text-muted-foreground">Step 1</div>
            <h3 className="mt-1 font-medium">Reach out</h3>
            <p className="mt-2 text-sm text-muted-foreground">Contact us on LINE or email with product, quantity, and destination.</p>
          </li>
          <li className="rounded-2xl border bg-card p-6">
            <div className="text-sm text-muted-foreground">Step 2</div>
            <h3 className="mt-1 font-medium">Confirm details</h3>
            <p className="mt-2 text-sm text-muted-foreground">We’ll confirm availability, pricing, lead time, and shipping options.</p>
          </li>
          <li className="rounded-2xl border bg-card p-6">
            <div className="text-sm text-muted-foreground">Step 3</div>
            <h3 className="mt-1 font-medium">Invoice & dispatch</h3>
            <p className="mt-2 text-sm text-muted-foreground">Once payment is arranged, we prepare your order and share tracking.</p>
          </li>
        </ol>
        <div className="mt-8">
          <Button size="lg" onClick={() => document.querySelector('#contact')?.scrollIntoView({behavior:'smooth'})}>
            Contact to order <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </Section>

      {/* ——— CONTACT ——— */}
      <Section id="contact" className="py-20">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Contact</h2>
            <p className="mt-2 text-muted-foreground">Reach our team for orders, partnerships, or distribution.</p>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5" />
                <div>
                  <div className="text-sm text-muted-foreground">LINE</div>
                  <a href="https://line.me/ti/p/your-line-id" target="_blank" rel="noreferrer" className="font-medium inline-flex items-center gap-1">
                    @nabi.spirits <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5" />
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <a href="mailto:sales@nabi-spirits.com" className="font-medium">sales@nabi-spirits.com</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5" />
                <div>
                  <div className="text-sm text-muted-foreground">Phone</div>
                  <a href="tel:+66900000000" className="font-medium">+66 90 000 0000</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5" />
                <div>
                  <div className="text-sm text-muted-foreground">Address</div>
                  <div className="font-medium">99 Moo 9, Mueang Chiang Rai, Chiang Rai 57000, Thailand</div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button asChild>
                <a href="#howto">How to order</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="https://line.me/ti/p/OcB6eVZ22s" target="_blank" rel="noreferrer">Chat on LINE</a>
              </Button>
            </div>
          </div>

          <Card className="overflow-hidden border-muted/60">
            <div className="aspect-video bg-muted grid place-items-center">
              <div className="text-center">
                <div className="text-sm text-muted-foreground">LINE QR Placeholder</div>
                <div className="mt-2 text-xs text-muted-foreground">Replace with your real QR image</div>
              </div>
            </div>
            <CardHeader>
              <CardTitle>We’ll get back within 1 business day</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Share your product list, quantities, delivery location, and any special requirements.
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* ——— FOOTER ——— */}
      <footer className="border-t py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} Nabi Spirits Co., Ltd. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="#about" className="hover:text-foreground">About</a>
            <a href="#products" className="hover:text-foreground">Products</a>
            <a href="#contact" className="hover:text-foreground">Contact</a>
          </div>
        </div>
      </footer>

      {/* ——— PRODUCT INSIGHT MODAL ——— */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-xl">
          {active && (
            <>
              <DialogHeader>
                <DialogTitle>{active.name}</DialogTitle>
                <DialogDescription>{active.tagline}</DialogDescription>
              </DialogHeader>
              <div className="grid sm:grid-cols-2 gap-4">
                <img src={active.image} alt={active.name} className="w-full h-48 object-cover rounded-lg" />
                <div className="space-y-3">
                  <div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Tasting notes</div>
                    <div className="text-sm">{active.insight.tasting}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Ingredients</div>
                    <div className="text-sm">{active.insight.ingredients}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Origin</div>
                    <div className="text-sm">{active.insight.origin}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Best serve</div>
                    <div className="text-sm">{active.insight.serve}</div>
                  </div>
                </div>
              </div>
              <div className="pt-2 flex gap-3">
                <Button asChild className="flex-1">
                  <a href="#howto">How to order</a>
                </Button>
                <Button variant="outline" asChild className="flex-1">
                  <a href="#contact">Contact</a>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
