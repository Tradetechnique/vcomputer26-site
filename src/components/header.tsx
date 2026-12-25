"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";

import type { DomainNavGroup } from "@/lib/domains";
import { Button } from "@/components/ui/button";
import { Signature } from "@/components/logo";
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

export interface HeaderProps {
  /** Les expertises rangées par métier, calculées côté serveur. */
  domaines: DomainNavGroup[];
}

const CTA = "Demander un diagnostic";

export function Header({ domaines }: HeaderProps) {
  const pathname = usePathname();
  const [menuOuvert, setMenuOuvert] = React.useState(false);
  const fermer = () => setMenuOuvert(false);

  const courant = (chemin: string) =>
    pathname === chemin || pathname.startsWith(`${chemin}/`)
      ? ("page" as const)
      : undefined;

  return (
    <header className="sticky top-0 z-50 border-b border-encre/20 bg-tole">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="vcomputer26, retour à l’accueil"
          className="rounded-md"
        >
          <Signature />
        </Link>

        <div className="flex items-center gap-2">
          {/* Navigation : écrans larges */}
          <NavigationMenu
            aria-label="Navigation principale"
            className="hidden lg:flex"
          >
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/accompagnement"
                    aria-current={courant("/accompagnement")}
                    className={navigationMenuTriggerStyle()}
                  >
                    Accompagnement
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger aria-current={courant("/articles")}>
                  Expertises
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[52rem] max-w-[calc(100vw-5rem)] p-6">
                    <div className="grid grid-cols-4 gap-6">
                      {domaines.map((domaine) => (
                        <div key={domaine.key}>
                          <p className="t-label border-b border-encre/25 pb-2 text-encre/75">
                            {domaine.label}
                          </p>
                          <ul className="mt-2 flex flex-col">
                            {domaine.links.map((lien) => (
                              <li key={lien.url}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    href={lien.url}
                                    className="-mx-2 block rounded-sm px-2 py-1.5 text-[0.95rem] font-semibold leading-snug chasse-action hover:bg-encre/10"
                                  >
                                    {lien.title}
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <NavigationMenuLink asChild>
                      <Link
                        href="/articles"
                        className="mt-5 inline-flex items-center gap-1.5 text-[0.95rem] font-bold underline decoration-cavalier decoration-2 underline-offset-4 chasse-action hover:text-cavalier-fonce"
                      >
                        Toutes les expertises
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/portfolio"
                    aria-current={courant("/portfolio")}
                    className={navigationMenuTriggerStyle()}
                  >
                    Cas clients
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* À l'encre : le rouge reste au bouton d'action de la page elle-même. */}
          <Button
            asChild
            variant="secondary"
            className="ml-2 hidden sm:inline-flex"
          >
            <Link href="/#contact">{CTA}</Link>
          </Button>

          {/* Navigation : téléphones et tablettes */}
          <div className="lg:hidden">
            <Sheet open={menuOuvert} onOpenChange={setMenuOuvert}>
              <SheetTrigger
                aria-label="Ouvrir le menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border-[1.5px] border-encre text-encre transition-colors hover:bg-encre hover:text-fiche-blanc"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </SheetTrigger>
              <SheetContent side="right" aria-label="Menu">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>

                <nav
                  aria-label="Navigation principale"
                  className="mt-6 flex flex-col"
                >
                  <Link
                    href="/accompagnement"
                    onClick={fermer}
                    aria-current={courant("/accompagnement")}
                    className="border-b border-encre/20 py-3 text-xl font-extrabold chasse-titre"
                  >
                    Accompagnement
                  </Link>

                  <div className="border-b border-encre/20 py-3">
                    <Link
                      href="/articles"
                      onClick={fermer}
                      aria-current={courant("/articles")}
                      className="text-xl font-extrabold chasse-titre"
                    >
                      Expertises
                    </Link>
                    {domaines.map((domaine) => (
                      <div key={domaine.key} className="mt-4">
                        <p className="t-label text-encre/75">{domaine.label}</p>
                        <ul className="mt-1 flex flex-col">
                          {domaine.links.map((lien) => (
                            <li key={lien.url}>
                              <Link
                                href={lien.url}
                                onClick={fermer}
                                className="block py-1.5 text-[1.0625rem] font-semibold chasse-action"
                              >
                                {lien.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/portfolio"
                    onClick={fermer}
                    aria-current={courant("/portfolio")}
                    className="border-b border-encre/20 py-3 text-xl font-extrabold chasse-titre"
                  >
                    Cas clients
                  </Link>
                </nav>

                <Button asChild size="lg" className="mt-8 w-full shrink-0">
                  <Link href="/#contact" onClick={fermer}>
                    {CTA}
                  </Link>
                </Button>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
