"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

interface ServiceLink {
  title: string;
  url: string;
}

export interface HeaderProps {
  services?: ServiceLink[];
}

const defaultServices: ServiceLink[] = [
  { title: "Google Ads & réseaux sociaux", url: "/articles/google-ads-reseaux-sociaux" },
  { title: "Développement site web pro", url: "/articles/developpement-site-web-pro" },
  { title: "Odoo installation & configuration", url: "/articles/odoo-installation-configuration" },
  { title: "PrestaShop & WordPress", url: "/articles/prestashop-wordpress" },
  { title: "Amazon Vendor", url: "/articles/amazon-vendor" },
  { title: "Marketplaces e-commerce", url: "/articles/marketplaces-ecommerce" },
  { title: "Software / CRM sur mesure", url: "/articles/software-crm-sur-mesure" },
  { title: "GoHighLevel CRM", url: "/articles/gohighlevel-crm-prospection" },
  { title: "Outils IA & intégration", url: "/articles/outils-ia-integration" },
];

export function Header({ services = defaultServices }: HeaderProps) {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 0.85]);
  const blur = useTransform(scrollY, [0, 80], [0, 16]);
  const padding = useTransform(scrollY, [0, 80], [16, 10]);

  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <motion.header
      style={{
        backgroundColor: useTransform(
          bgOpacity,
          (v) => `hsla(240, 14%, 4%, ${v})`,
        ),
        backdropFilter: useTransform(blur, (v) => `blur(${v}px)`),
        paddingTop: padding,
        paddingBottom: padding,
      }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/0 transition-colors"
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 group transition-transform hover:scale-105"
          aria-label="vcomputer26 — Accueil"
        >
          <Logo size={36} idSuffix="header" className="drop-shadow-[0_0_12px_rgba(34,211,238,0.25)]" />
          <span className="font-display text-lg font-semibold tracking-tight">
            vcomputer26
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-2">
          <Link
            href="/"
            className={cn(navigationMenuTriggerStyle(), "px-4")}
          >
            Accueil
          </Link>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[420px] gap-1 p-3 sm:w-[480px] sm:grid-cols-2">
                    {services.map((s) => (
                      <li key={s.url}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={s.url}
                            className="block rounded-xl px-3 py-2 text-sm hover:bg-white/5 focus:bg-white/5 focus:outline-none"
                          >
                            {s.title}
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <Link
            href="/portfolio"
            className={cn(navigationMenuTriggerStyle(), "px-4")}
          >
            Portfolio
          </Link>
          <Link href="/#contact" className={cn(navigationMenuTriggerStyle(), "px-4")}>
            Contact
          </Link>
          <Button variant="gradient" size="sm" asChild className="ml-2">
            <Link href="/#contact">Démarrer un projet</Link>
          </Button>
        </nav>

        {/* Mobile menu */}
        <div className="md:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              aria-label="Ouvrir le menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-colors hover:bg-white/[0.06]"
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-1">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-base font-medium hover:bg-white/5"
                >
                  Accueil
                </Link>
                <div className="mt-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Services
                </div>
                {services.map((s) => (
                  <Link
                    key={s.url}
                    href={s.url}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm hover:bg-white/5"
                  >
                    {s.title}
                  </Link>
                ))}
                <Link
                  href="/portfolio"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 rounded-xl px-3 py-2 text-base font-medium hover:bg-white/5"
                >
                  Portfolio
                </Link>
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-base font-medium hover:bg-white/5"
                >
                  Contact
                </Link>
                <Button
                  variant="gradient"
                  size="lg"
                  asChild
                  className="mt-4"
                >
                  <Link
                    href="/#contact"
                    onClick={() => setMobileOpen(false)}
                  >
                    Démarrer un projet
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
