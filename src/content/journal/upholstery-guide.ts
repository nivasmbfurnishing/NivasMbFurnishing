import type { Story } from "@/data/journal";
import { studies } from "../collection-studies";

const study = studies.upholstery;
export const upholsteryGuide: Story = {
  cover: { id: "upholstery", alt: "Striped throw on a piped olive sofa arm" },
  slug: "sofa-fabric-requirement-calculator",
  title: "How Much Fabric Is Required for a Sofa?",
  subtitle: "3-Seater, 5-Seater and L-Shaped Sofa Guide",
  seoTitle: "Sofa Fabric Calculator – 3, 5 and L-Shaped Sofa Guide",
  description:
    "Estimate sofa upholstery fabric in metres from panel dimensions, cushions, fabric width and pattern repeat. Compare a three-seater with a five-seat set.",
  category: "Upholstery",
  intro:
    "How much fabric is required for a sofa? A simple 210 cm three-seater with three loose seat cushions works out to about 13.4 metres in the conservative panel example below, using 140 cm cloth. A five-seat set needs a separate calculation for each frame. Measure the back, both sides of the arms and the cushion undersides before buying. The estimate is a budget allowance, not a cutting instruction.",
  published: "2026-12-27",
  modified: "2026-12-27",
  photoNote:
    "NIVAS showroom photographs are identified in captions. Interior studies are styling illustrations, not customer projects.",
  guide: {
    id: "upholstery",
    links: ["upholstery", "furnishing"],
    references: [
      [
        "Modern Fabrics · Yardage chart for upholstery and slipcovers",
        "https://www.modern-fabrics.com/fabric-yardage-chart",
      ],
      [
        "Fabric & Supply · Upholstery yardage, fabric widths and allowances",
        "https://fabricandsupply.com/pages/yardage-estimator",
      ],
    ],
    table: [
      ["Configuration", "Measure separately", "Easy to miss"],
      ["Single chair", "One frame", "Both outer arms"],
      ["Two-seater", "One frame", "Full back panel"],
      ["Three-seater", "One frame", "Deck below cushions"],
      ["Five seats", "Three plus two or three plus two chairs", "Extra arm pairs"],
      ["Seven seats", "Three plus two plus two", "Three outside backs"],
      ["L-shaped", "Main run and return", "Corner overlap"],
      ["Recliner", "Individual moving sections", "Footrests and hidden flaps"],
    ],
    faq: [
      [
        "Can I estimate from a photograph?",
        "A photograph helps identify seams and separate covers. Include a tape against the arm and seat for scale, then measure the hidden faces before committing to a length.",
      ],
      [
        "Should I include scatter cushions?",
        "Only if they will use the same cloth. For a square cover, count both faces and any boxing. Use a separate estimate for a contrast fabric or patterned border.",
      ],
      [
        "What if the design runs across the roll?",
        "Ask if the cloth can be used sideways. This can avoid a seam across a long back when the height fits the width. The calculator assumes conventional vertical cutting.",
      ],
      [
        "How do I enter mixed cushion sizes?",
        "Run the frame with one group of cushions and record the difference between that and a frame without cushions. Add only the extra cushion allowance for each additional group.",
      ],
      [
        "Is 25% a trade standard?",
        "It is an explicit planning choice for this tool. A cutter working from the stripped covers may use less or considerably more. Ask for a scaled layout when the fabric is costly.",
      ],
    ],
  },
  chapters: [
    {
      spread: {
        photos: [{ id: study.styles[0].image, alt: study.styles[0].alt }],
        caption: "The curved arm on this NIVAS display shows why a straight measurement can miss fabric.",
      },
      heading: "Start at the back of the sofa",
      paragraphs: [
        "Pull the sofa forward if it is safe to do so. The broad rectangle facing the wall can be one of the most expensive pieces to replace. Photograph it straight on. Follow the seam around to the side and look for a separate panel below the arm. A sofa that looks simple from the front often has several changes of direction behind it.",
        "Measure the overall length from the outside of one arm to the other. Record depth from the back to the front edge and upholstered height from the lower fabric edge to the top, excluding exposed legs. Use a soft tape over a rolled edge. The distance through the air from seam to seam will be shorter than the distance travelled by the cloth.",
        "Remove each loose cushion and look underneath. Is the seat deck covered in the same fabric, a lining or a combination? Can you reverse the cushions? Count every removable seat and back cushion that needs a new cover. A fixed padded back has already been allowed for in the frame estimate. Counting it again as three loose cushions can inflate the purchase substantially.",
      ],
      collection: "upholstery",
    },
    {
      spread: {
        photos: [{ id: study.styles[1].image, alt: study.styles[1].alt }],
        caption: "Pile changes colour with direction. Keep a small arrow on the reverse of every sample.",
      },
      heading: "From square centimetres to running metres",
      paragraphs: [
        "A fabric shop sells length from a roll of a particular width. One running metre of 140 cm cloth supplies 1.4 square metres before seams and offcuts. Fabric & Supply’s upholstery guide discusses 54-inch material, roughly 137 cm. Check your own usable width between the selvedges. A price per metre means little without that measurement.",
        "Our rough model treats the outside and inside back as two full length-by-height rectangles. The deck is one length by depth. Four depth-by-height faces allow for the inside and outside of two arms. We use the full height even though many arms are lower. This deliberately generous simplification leaves room for some curved surfaces, but it cannot describe carved frames or deep buttoning.",
        "For a 210 by 90 by 80 cm frame these rectangles add up to 81,300 square centimetres. For each of three seats assume a cushion width of 70 cm, a depth of 60 cm and a thickness of 12 cm. Two faces plus a strip around all four edges make 11,520 square centimetres per cushion. Three add 34,560. Divide the combined 115,860 by 140 and then by 100 for a theoretical 8.28 running metres.",
        "The tool adds a planning allowance of 25% for seams and inefficient layout. That gives about 10.35 metres on area alone. A second check below explains why it would be risky to place an order from that number.",
      ],
    },
    {
      spread: {
        photos: [{ id: study.styles[2].image, alt: study.styles[2].alt }],
        caption:
          "A broad uninterrupted back and small removable covers make very different demands on a roll.",
      },
      heading: "Why the cutting layout changes the answer",
      paragraphs: [
        "Suppose the cloth must run vertically up the back. You cannot fit a 210 cm panel across a 140 cm roll. You need two 80 cm lengths for each side of the back, two 90 cm lengths for the deck and four 80 cm lengths for the arms, assuming no sharing of remnants. That gives 820 cm for the frame alone.",
        "For the cushion allowance we use its total surface area divided by the roll width, about 247 cm in this case. Add it to 820 cm, allow the same quarter for cutting and you reach about 13.34 metres. The tool uses this more cautious row layout. It rounds upwards to the next tenth of a metre. The actual cutter can sometimes nest smaller pieces beside the main panels.",
        "A vertical repeat changes each row. If a motif comes back every 32 cm, an 80 cm panel may consume 96 cm to start the following panel at the right place. Matching across cushions needs a separate horizontal check. Bring a full-width photograph with a ruler beside the design. For velvet or directional prints the cutter may be unable to turn a piece around to fill a gap.",
      ],
    },
    {
      spread: {
        photos: [{ id: "collections/consultation", alt: "NIVAS consultation tables for comparing fabrics" }],
        caption: "Bring photographs of the seams and measurements to the consultation tables in Bistupur.",
      },
      heading: "How to count five seats, seven seats and a corner",
      paragraphs: [
        "For a five-seater made of a three and a two, enter the long frame first. Save the result and repeat with the shorter frame. Add the metres before multiplying by your agreed sofa fabric price per metre. A three plus two individual chairs uses six arms rather than four. It is a different order even if the total sitting width is identical.",
        "A seven-seat arrangement may have two matching loveseats. Measure one and double it only after checking both. If a chair stands in front of a window, a patterned outside back may be visible from the balcony. Discuss where the largest motif will sit on each of those smaller frames.",
        "For an L-shaped sofa draw a plan looking down. Mark the joint between the main portion and the return. Give the corner to one section only. Enter the other from the joint onwards. Select the number of upholstered arms actually present on each section. A chaise may have a long boxed pad rather than a square seat. Replace the suggested cushion dimensions with your measurements.",
      ],
    },
    {
      heading: "What belongs in a reupholstery estimate?",
      paragraphs: [
        "Separate the decorative cloth from labour, foam, webbing, backing, zips, piping and any repair to the frame. Ask which of these can be assessed only after the old cover comes off. Agree on a point at which work pauses for approval if the condition underneath is different from what you expected.",
        "For a recliner, photograph the footrest extended and the space behind the moving back. Ask the upholsterer to inspect the flexible joins and hidden flaps. Use the frame result only as a starting point. Skirts, deep tufting, contrast borders and cut-on-the-bias piping require their own layouts. A small area of piping may consume an unexpectedly long diagonal strip.",
        "Take the sketch, the preferred feel and a cutting estimate to Bistupur when comparing upholstery fabrics. Ask for the repeat, usable width, cleaning guidance and dye lot on the same slip as the rate. Have the upholsterer confirm the final quantity for that specific cloth before it is cut.",
      ],
    },
    {
      heading: "A five-seat order worked through in metres",
      paragraphs: [
        "Keep the three-seater from our example and add a two-seater measuring 150 cm long, 90 cm deep and 80 cm high. Give it two loose cushions, each 75 cm across, 60 cm deep and 12 cm thick. Keep the same plain 140 cm fabric. Run the calculator again with two seats and two upholstered arms.",
        "Notice what happens to the back. Even though this sofa is 60 cm shorter, its 150 cm length still needs two widths. The row allowance for the frame remains 820 cm. Each cushion adds 12,240 square centimetres including the edge strip. At the chosen width that adds about 175 cm for two. With the cutting reserve and rounding, the smaller sofa comes to 12.5 metres. Together the two estimates make 25.9 metres.",
        "That small difference between frames is a clue to ask for a combined cutting plan. A narrow piece beside a back panel might yield a cushion edge or an arm facing for the other sofa. If the upholsterer can share those pieces, the final order could fall. A centre panel flanked by two matching sides might also look much better than a single join close to one end.",
        "Check the heading on any yardage chart you use. Modern Fabrics, for instance, gives 18 yards, or about 16.46 metres, for a three-cushion sofa slipcover. A removable cover has to come off the sofa and may include a skirt. That figure answers a different question from the one about cloth fixed to a frame.",
        "Compare the resulting signed-off length with the cost of buying a different usable width. Keep the same foam and labour specification on both estimates so you can see the effect of the fabric alone.",
      ],
    },
  ],
};
