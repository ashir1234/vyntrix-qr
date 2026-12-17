import Link from "next/link";
import { author } from "@/lib/author";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${MONTHS[Number(month) - 1]} ${Number(day)}, ${year}`;
}

export function ArticleByline({
  published,
  modified,
  minutes,
}: {
  published: string;
  modified: string;
  minutes: number;
}) {
  return (
    <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--muted)]">
      <Link
        href={author.path}
        className="inline-flex items-center gap-2 font-medium text-[var(--foreground)]"
      >
        <img
          src={author.image}
          alt=""
          width={32}
          height={32}
          className="h-8 w-8 rounded-full object-cover object-[center_18%]"
        />
        {author.name}
      </Link>
      <span aria-hidden="true">·</span>
      <span>Published {formatDate(published)}</span>
      <span aria-hidden="true">·</span>
      <span>Updated {formatDate(modified)}</span>
      <span aria-hidden="true">·</span>
      <span>{minutes} min read</span>
    </p>
  );
}
