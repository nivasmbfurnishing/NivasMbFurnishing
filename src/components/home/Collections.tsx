"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { collections, flooringPlanks } from "@/data/collections";
import { Arrows } from "@/components/ui/Arrows";
import { useSwipe } from "@/components/ui/useSwipe";
import { useScrollSequence } from "@/components/ui/useScrollSequence";
import { SequencePhotos } from "@/components/ui/SequencePhotos";

const photos = [...collections, flooringPlanks];

export function Collections() {
  const { root, index, choose, setPreview } = useScrollSequence(collections.length);
  const [planks, setPlanks] = useState(false);
  const item = collections[index];
  const flooring = item.id === "flooring";
  const move = (delta: number) => choose(index + delta);
  const swipe = useSwipe(move);

  return (
    <section ref={root} id="collections" data-nav="collections" className="collections sequence"
      style={{ "--intervals": collections.length - 1 } as CSSProperties}>
      {collections.map(({ id }, i) => <span aria-hidden="true" key={id} className="step-target" style={{ top: "calc(var(--step) * " + i + ")" }} id={"collection-" + id} />)}
      <div className="sequence-frame">
        <div className="wrap explorer">
          <div className="collection-copy">
            <p className="eyebrow">Our collections</p>
            <h2>Curated for Every<br /><em>Corner of Home.</em></h2>
            <div className="collection-list" onMouseLeave={() => setPreview(null)}>
              {collections.map(({ title, id }, i) => (
                <button key={id} type="button" aria-pressed={i === index}
                  onMouseMove={(e) => { if (e.movementX || e.movementY) setPreview(i); }}
                  onFocus={(e) => { if (e.target.matches(":focus-visible")) choose(i); }}
                  onClick={() => choose(i)}>
                  <span>0{i + 1}</span>{title}<ArrowUpRight />
                </button>
              ))}
            </div>
            <div className="collection-mobile">
              <label>
                <select aria-label="Choose a collection" value={index} onChange={(e) => choose(Number(e.target.value))}>
                  {collections.map(({ title, id }, i) => <option key={id} value={i}>{title}</option>)}
                </select>
                <ChevronDown />
              </label>
              <Arrows label="collection" move={move} />
            </div>
          </div>
          <figure className="collection-figure" {...swipe}>
            <SequencePhotos photos={photos} index={flooring && planks ? collections.length : index} />
            <figcaption>
              <span className="folio">0{index + 1} / 0{collections.length}</span>
              <div key={item.id}>
                <p><span className="sr-only">{item.title}. </span>{item.detail}</p>
                {collections.filter(category => category.href).map(category => (
                  <div key={category.id} hidden={category.id !== item.id}>
                    <a className="ink-link" href={category.href}>Explore {category.title} <ArrowUpRight /></a>
                  </div>
                ))}
                {flooring && (
                  <div className="flooring-options" role="group" aria-label="Preview a flooring pattern">
                    <button type="button" aria-pressed={!planks} onClick={() => setPlanks(false)}>Herringbone</button>
                    <button type="button" aria-pressed={planks} onClick={() => setPlanks(true)}>Long planks</button>
                  </div>
                )}
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
