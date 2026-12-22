"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { collections, collectionImage } from "@/data/collections";
import { useReducedMotion } from "@/components/useReducedMotion";

const filters = ["All", "Windows", "Living", "Bedroom", "Walls & Floors", "Dining"];

export function Collections({ directory = false }: { directory?: boolean }) {
  const [filter, setFilter] = useState("All");
  const reduced = useReducedMotion();
  const visible = collections.filter(item => filter === "All" || item.groups.includes(filter));
  const Heading = directory ? "h1" : "h2";
  return (
    <section id="collections" className="catalogue" data-nav="collections" aria-labelledby="catalogue-title">
      <div className="wrap">
        <header>
          <Heading id="catalogue-title">Explore Our <em>Collections</em></Heading>
          <p>Discover the details of beautiful living.</p>
        </header>
        <div className="catalogue-filters" role="group" aria-label="Filter collections">
          {filters.map(name => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
              {filter === name && <motion.span layoutId="category-underline" transition={{ duration: reduced ? 0 : .35 }} />}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{visible.length} collections shown</p>
        <div className="catalogue-grid" data-count={visible.length}>
          {visible.map(item => (
            <motion.div key={item.id} layout={reduced ? false : "position"} transition={{ duration: .42 }}>
              <Link id={"collection-" + item.id} className="catalogue-tile" href={item.href} prefetch={false}>
                <Image src={collectionImage(item)} alt={item.alt} fill
                  sizes="auto, (max-width: 720px) 88vw, (max-width: 1900px) 42vw, 806px" />
                <span className="tile-caption">
                  <span>{item.label}</span>
                  <span className="tile-action">Explore <ArrowUpRight /></span>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
        {!directory && <Link className="ink-link" href="/collections">All collections <ArrowUpRight /></Link>}
      </div>
    </section>
  );
}
