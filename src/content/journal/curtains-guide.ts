import type { Story } from "@/data/journal";
import { studies } from "../collection-studies";

const study = studies.curtains;
export const curtainsGuide: Story = {
  cover: { id: "curtains", alt: "Caramel drapes and sheers in sunlight" },
  slug: "curtain-price-stitching-cost-jamshedpur",
  title: "Curtain Prices in Jamshedpur",
  subtitle: "Fabric, Stitching and Installation Costs",
  seoTitle: "Curtain Prices in Jamshedpur – Fabric & Stitching Costs",
  description:
    "Calculate curtain fabric for a six-foot window, compare lining, stitching and track charges and plan a practical budget for a 2 BHK or 3 BHK in Jamshedpur.",
  category: "Window dressing",
  intro:
    "To estimate curtain prices in Jamshedpur, start with the track width and finished drop. A six-foot track with double fullness, 140 cm usable fabric and a 240 cm drop takes three widths, or about 8.1 metres with 30 cm allowed for stitching per length. Multiply by your fabric rate, then price lining, tailoring, hardware and fitting separately. The most useful figure on the estimate is the total for a working window.",
  published: "2026-12-27",
  modified: "2026-12-27",
  photoNote:
    "NIVAS showroom photographs are identified in captions. Interior studies are styling illustrations, not customer projects.",
  guide: {
    id: "curtains",
    links: ["curtains", "blinds"],
    references: [
      ["IndiaMART · Curtain listings in Jamshedpur", "https://dir.indiamart.com/jamshedpur/curtains.html"],
      [
        "IKEA India · Ready-made sheer curtain packs and dimensions",
        "https://www.ikea.com/in/en/cat/net-sheer-curtains-700221/",
      ],
    ],
    table: [
      ["Component", "Billing unit", "Check before agreeing"],
      ["Face cloth", "Running metre", "Usable width and repeat"],
      ["Lining", "Metre or panel", "Separate layer or sewn in"],
      ["Making", "Panel, width or metre", "Heading, tape and hems"],
      ["Hardware", "Length or kit", "Brackets, rings, runners and ends"],
      ["Fitting", "Window or visit", "Removal and access"],
    ],
    faq: [
      [
        "How do I enter a six-foot window?",
        "Six feet is 182.88 cm. Enter that only if it is also the working rail length. If the rail extends beyond the opening, use its longer dimension.",
      ],
      [
        "Can I use this for wide-width sheers?",
        "Only for fabric cut in vertical lengths. If the fabric width supplies the full drop and the roll runs sideways, ask for a continuous-width calculation that includes the side hems.",
      ],
      [
        "Are blackout curtains always dearer?",
        "Compare complete constructions. A lined decorative fabric includes two materials and joining labour. A single blackout fabric may need a different support. Check the completed totals for the same opening.",
      ],
      [
        "Should I round the width of every window separately?",
        "Yes for an initial estimate. The tailor may use a spare half-width from another room if colour, drop, pattern and direction agree. Ask to see the proposed join.",
      ],
      [
        "What information helps a showroom prepare a quote?",
        "Label a photo for each room with rail width, drop, preferred opening direction and privacy needs. Include a picture of existing hardware if you plan to reuse it.",
      ],
    ],
  },
  chapters: [
    {
      spread: {
        photos: [{ id: study.styles[0].image, alt: study.styles[0].alt }],
        caption: "A sheer layer needs its own fabric calculation and enough space to move freely.",
      },
      heading: "Why two curtain prices are hard to compare",
      paragraphs: [
        "One listing might describe a single finished curtain, another a pair, a third a running metre of unstitched cloth. IndiaMART’s Jamshedpur listings checked on 27 December 2026 included a curtain fabric indication of ₹250 per metre alongside per-piece offers. At that illustrative rate the 8.1 metres above would cost ₹2,025 for the face cloth alone. It is a marketplace example, not a NIVAS quote. Width, specification, order quantity and tax need checking with the seller.",
        "Take a ready-made pair out of the equation for a moment. If two packs each have the right length, compare their combined flat width with what the heading needs. Two panels measuring 140 cm each supply 280 cm. Spread across 183 cm of track, that gives roughly 1.53 times fullness before any returns. If you like a deeper gather you might need a second pack, even though the first pair closes.",
        "Allow for shortening, moving a rod and adding a privacy layer when comparing that option with customised curtains. Ready-made lengths are particularly useful for a standard opening with a flexible rod position. A continuous track across a window and balcony door may justify tailored panels simply because they can part where you walk through.",
      ],
      collection: "curtains",
    },
    {
      spread: {
        photos: [{ id: study.styles[1].image, alt: study.styles[1].alt }],
        caption:
          "The folds of velvet catch light in one direction. Keep the pile running consistently across joined widths.",
      },
      heading: "Where the next metre goes",
      paragraphs: [
        "Measure the rail that carries the curtains. Exclude decorative finials. If you have only a window opening, first decide where the brackets can safely sit and how far the open curtains should stack beyond the glass. A narrow strip of wall next to a cupboard may put a practical limit on the extension. Draw that detail on the sketch.",
        "Measure down from the actual hook or ring position to the desired hem, checking both ends and the centre. Eyelets can leave cloth standing above the pole. A ceiling track may hide the hooks behind a pelmet. Ask the tailor which point to use for each heading. Record the finished drop separately from the extra cloth for turning the top and bottom.",
        "Now multiply 183 cm by two. Divide the resulting 366 cm by 140 cm and round up to three full lengths. Add 30 cm to a 240 cm drop for this example and multiply 270 cm by three. The calculator assumes plain cloth cut vertically. A tailor may split one length down the middle to balance a pair, or recommend four widths to keep seams out of sight. Have that decision priced before approving the cut.",
      ],
    },
    {
      spread: {
        photos: [{ id: study.styles[2].image, alt: study.styles[2].alt }],
        caption:
          "The sofa beside the NIVAS window display gives a useful sense of how much space open curtains occupy.",
      },
      heading: "What should stitching charges include?",
      paragraphs: [
        "Ask for the heading by name and a small made sample. A gathered tape, a hand-set pleat and a wave system distribute the same amount of cloth differently. Wave runners have a set spacing. Use the fabric factor specified for that system. Confirm if a making charge covers tape, hooks, joining, side turns, weights and the final pressing.",
        "A light cotton or linen blend might need a generous hem to hang cleanly. Ask about dimensional change under the intended cleaning method before setting the length. With a large print, place adjacent lengths together. If a 270 cm cut has to start at the same point on a 60 cm repeat, reserving 300 cm per length takes the example to nine metres. An offset pattern needs its own layout.",
        "A plain lining adds a second fabric and extra work at the edges. A separate blackout layer may also need another track. Ask how much of the quote belongs to the lining itself and how much to sewing it in. Check a sample against a bright window and look at the edges. Light leaking above a rod will remain visible even through excellent blackout cloth.",
      ],
    },
    {
      spread: {
        photos: [{ id: "embroidery", alt: "Raised floral embroidery on ivory fabric" }],
        caption:
          "Thick embroidery changes the way fabric gathers at the heading. Ask to see one finished fold.",
      },
      heading: "Rods, tracks and the fitting visit",
      paragraphs: [
        "A pole quote should specify its length, diameter, finish, rings and brackets. For a track, check how many runners are supplied and where the joints fall. A centre support that stops a panel halfway may be fine for a balanced pair and quite wrong for a curtain that must sweep all the way to one end.",
        "Look up before ordering a double track. A false ceiling, a projecting air conditioner or a shallow recess can change the fixing method. Allow clearance between the sheer and the heavier fabric so that a pleat on one does not drag the other along. Photograph the ceiling junction and ask the fitter to confirm the support and access required.",
        "Request installation as a separate total. Ask about taking down the old pole, making good holes, travel and any return visit after alterations. Once hung, close both layers independently, use the balcony door and check the hem across the opening. Keep spare hooks and a note of the runner type with the invoice.",
      ],
    },
    {
      heading: "A room-by-room budget for a 2 BHK or 3 BHK",
      paragraphs: [
        "Consider a two-bedroom flat with one 280 cm living room rail and two bedroom rails of 183 cm each. At double fullness and 140 cm usable width, the living room takes four lengths and the bedrooms three each. With the same 270 cm cutting length throughout, you need 27 metres before matching. Add a third similar bedroom and the calculation becomes 35.1 metres.",
        "These are example openings, not standard flat sizes. A second window in a corner bedroom changes the total immediately. Calculate each distinct size separately. A small extension from 280 to 285 cm on that living room rail takes the theoretical requirement from four to five widths. This is a useful moment to discuss the heading and actual usable width with the tailor.",
        "If the budget feels stretched, protect night privacy in the bedrooms first. Price a simple face fabric with a suitable lining and compare it with a decorative blackout fabric. In the living room, keep the rail provision for a second layer even if you buy the sheers later. Ask for a room-wise quote so you can see exactly what postponing a layer saves.",
      ],
    },
    {
      heading: "Comparing two fabric books on the same rail",
      paragraphs: [
        "A revealing exercise in the showroom is to compare two usable widths on the longest window. Say the track measures 210 cm and you want twice that in flat cloth. A fabric with 140 cm available after removing the edges gives exactly three widths on paper. A fabric just five centimetres narrower needs four. At a cutting length of 270 cm, the shopping list changes from 8.1 to 10.8 metres.",
        "There is a useful way to compare the two rates without knowing the final stitching bill. Divide 10.8 by 8.1. The wider fabric could cost roughly a third more per metre and still produce the same face cloth total. Now ask the tailor to allow for seams, centre overlap and the little returns at the wall. Even a small deduction from that exact 420 cm can change the answer. Check if a slight reduction in fullness would still give the fold you liked.",
        "Try the same exercise on the sheer. A wide sheer sold by the running metre may use the roll width as its height. Ask the salesperson to show you which edge becomes the hem. Once you see the weighted edge running along the bottom, it becomes easier to understand why the quantity on the bill looks so different.",
        "Photograph the two swatches side by side and write the finished totals under them. When you return to the room, choose between complete curtains with the same lining and hardware. That is a much easier decision than trying to remember two prices from the fabric books.",
      ],
    },
  ],
};
