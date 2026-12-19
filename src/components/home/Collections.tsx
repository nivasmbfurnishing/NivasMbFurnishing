"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { collections } from "@/data/collections";
import { Arrows } from "@/components/ui/Arrows";
import { useSwipe } from "@/components/ui/useSwipe";
import { useScrollSequence } from "@/components/ui/useScrollSequence";
import { SequencePhotos } from "@/components/ui/SequencePhotos";

export function Collections() {
  const { root, index, choose, setPreview } = useScrollSequence(collections.length);
  const item = collections[index];
  const move = (delta: number) => choose(index + delta);
  const swipe = useSwipe(move);

  return (
    <section ref={root} id="collections" data-nav="collections" className="collections sequence">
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
            <SequencePhotos photos={collections} index={index} />
            <figcaption>
              <span className="folio">0{index + 1} / 0{collections.length}</span>
              <p key={item.id}><span className="sr-only">{item.title}. </span>{item.detail}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
