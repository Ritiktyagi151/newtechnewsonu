"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { productCategories } from "@/data/legacyCards";

export default function ProductSearch({ onSelect }: { onSelect: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = productCategories.filter(({ name, slug }) =>
    terms.every(term => (name + " " + slug).toLowerCase().includes(term))
  );

  function reset() {
    setQuery("");
    setOpen(false);
  }

  return (
    <form
      role="search"
      className="relative w-full shrink-0 normal-case tracking-normal xl:w-[196px] 2xl:w-[208px]"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape") reset();
      }}
      onSubmit={event => {
        event.preventDefault();
        if (!query.trim() || !matches.length) return;
        router.push(matches[0].url);
        reset();
        onSelect();
      }}
    >
      <label className="flex h-11 items-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-3.5 backdrop-blur-md focus-within:border-white/80 md:h-10">
        <FaSearch aria-hidden="true" className="shrink-0 text-sm text-blue-400" />
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search products"
          autoComplete="off"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={event => { setQuery(event.target.value); setOpen(true); }}
          className="min-w-0 flex-1 bg-transparent text-base font-medium text-white outline-none placeholder:text-[13px] placeholder:font-bold placeholder:uppercase placeholder:tracking-wide placeholder:text-white/95 2xl:placeholder:text-sm"
        />
      </label>
      {open && query.trim() && (
        <div className="absolute right-0 top-full z-20 mt-2 max-h-[45dvh] w-full overflow-y-auto overscroll-contain whitespace-normal rounded-xl bg-white p-2 text-sm font-medium text-[#0B2545] shadow-xl xl:w-80">
          {matches.map(({ name, url }) => (
            <Link key={url} href={url} onClick={() => { reset(); onSelect(); }}
              className="block rounded-lg px-3 py-2.5 hover:bg-blue-50 focus:bg-blue-50">
              {name}
            </Link>
          ))}
          {!matches.length && <p role="status" className="p-3">No products found</p>}
        </div>
      )}
    </form>
  );
}
