import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ArticleCardProps {
  title: string;
  description: string;
  url: string;
}

export function ArticleCard({ title, description, url }: ArticleCardProps) {
  return (
    <Link
      href={url}
      className="group block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <Card className="h-full transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] hover:-translate-y-1">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription className="pt-2 leading-relaxed">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <span className="inline-flex items-center text-sm font-medium text-sky-400 group-hover:text-sky-300 transition-colors">
            Lire l&apos;article
            <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
