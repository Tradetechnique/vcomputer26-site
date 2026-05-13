"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Globe,
  LayoutGrid,
  ShoppingBag,
  Package,
  Store,
  Code2,
  Target,
  Sparkles,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ServiceItem {
  title: string;
  description: string;
  icon?: string;
  url: string;
}

const iconMap: Record<string, LucideIcon> = {
  TrendingUp,
  Globe,
  LayoutGrid,
  ShoppingBag,
  Package,
  Store,
  Code2,
  Target,
  Sparkles,
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function ServicesGrid({ services }: { services: ServiceItem[] }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {services.map((service) => {
        const Icon = service.icon ? iconMap[service.icon] : undefined;
        return (
          <motion.div key={service.url} variants={item}>
            <Link
              href={service.url}
              className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl"
            >
              <Card className="h-full transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] hover:-translate-y-1">
                <CardHeader>
                  {Icon && (
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 ring-1 ring-white/10">
                      <Icon
                        className="h-6 w-6 text-sky-300"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription className="pt-2 text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="inline-flex items-center text-sm font-medium text-sky-400 transition-colors group-hover:text-sky-300">
                    En savoir plus
                    <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
