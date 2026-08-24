import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getSortedArticles } from "@/lib/articles";
import { getSortedProjects } from "@/lib/projects";
import { organizationSchema, websiteSchema } from "@/lib/seo";

import { Hero } from "@/components/hero";
import { AnimatedSection } from "@/components/animated-section";
import { ServicesGrid } from "@/components/services-grid";
import { ContactForm } from "@/components/contact-form";
import { DecorativeGrid } from "@/components/decorative-grid";
import { FloatingOrbs } from "@/components/floating-orbs";
import { JsonLd } from "@/components/json-ld";
import { ProjectTeaser } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const stats = [
  { label: "Années d'expérience", value: "10+" },
  { label: "Projets livrés", value: "120+" },
  { label: "Stacks maîtrisées", value: "15+" },
  { label: "Clients accompagnés", value: "80+" },
];

export default function HomePage() {
  const articles = getSortedArticles();
  const latestProjects = getSortedProjects().slice(0, 3);
  const services = articles.map((a) => ({
    title: a.title,
    description: a.description,
    icon: a.icon,
    url: a.url,
  }));

  return (
    <>
      <JsonLd data={[organizationSchema(), websiteSchema()]} />
      <Hero />

      {/* À propos */}
      <section id="about" className="relative">
        <DecorativeGrid />
        <AnimatedSection className="container relative mx-auto px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="gradient-text">vcomputer26</span>, votre partenaire digital
            </h2>
            <p className="mt-6 text-base text-muted-foreground leading-relaxed sm:text-lg">
              vcomputer26 accompagne entreprises et indépendants dans leur transformation digitale. Notre approche : comprendre votre métier, choisir les bons outils, et livrer des solutions qui scalent avec vous. Du e-commerce à l&apos;IA, en passant par le CRM et le marketing performance, on couvre toute la chaîne de valeur digitale.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat, idx) => (
              <AnimatedSection key={stat.label} delay={idx * 0.08} as="div">
                <Card className="h-full">
                  <CardContent className="flex flex-col items-center justify-center p-6 pt-6 text-center">
                    <span className="font-display text-3xl font-bold sm:text-4xl gradient-text">
                      {stat.value}
                    </span>
                    <span className="mt-2 text-xs text-muted-foreground sm:text-sm">
                      {stat.label}
                    </span>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* Services */}
      <section id="services" className="relative scroll-mt-24">
        <FloatingOrbs />
        <AnimatedSection className="container relative mx-auto px-6 py-20 sm:py-28">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Nos <span className="gradient-text">services</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Une expertise complète, du marketing à l&apos;IA. Chaque service est conçu pour s&apos;intégrer à votre écosystème existant.
            </p>
          </div>
          <ServicesGrid services={services} />
        </AnimatedSection>
      </section>

      {/* Dernières réalisations */}
      <section id="realisations" className="relative scroll-mt-24">
        <DecorativeGrid />
        <AnimatedSection className="container relative mx-auto px-6 py-20 sm:py-28">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Dernières <span className="gradient-text">réalisations</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Des projets concrets, conçus, développés et déployés pour nos
              clients — et pour nous-mêmes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latestProjects.map((project) => (
              <ProjectTeaser key={project.slug} project={project} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/portfolio">
                Voir tout le portfolio
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </AnimatedSection>
      </section>

      {/* Contact */}
      <section id="contact" className="relative scroll-mt-24">
        <DecorativeGrid />
        <AnimatedSection className="container relative mx-auto px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-2xl">
            <div className="mb-10 text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Parlons de <span className="gradient-text">votre projet</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Dites-nous où vous en êtes, ce que vous voulez accomplir, et on vous propose une feuille de route concrète sous 48 h.
              </p>
            </div>
            <Card>
              <CardContent className="p-6 sm:p-8">
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
