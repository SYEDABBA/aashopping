/* AA Shopping - product list
 *
 * TO ADD A PRODUCT: copy one block below, change the values, save, republish.
 *   id      short unique code, letters and numbers only (it goes in the link)
 *   name    what the customer sees
 *   line    one short line under the name
 *   price   what the customer pays, in rupees, no decimals
 *   cod     true = cash on delivery (the only payment route we offer)
 *   cat     kitchen | phone | car  (which chip it belongs to)
 *   tag     the label shown on the card
 *   saleCut 10 or 20: the most we will take off this item on a Daily Sale day
 *   images  three or four photos, first one shows on the grid
 *   desc    two or three sentences, facts only
 */

window.AA_CONFIG = {
  brand: "AA Shopping",
  tagline: "Small useful things for the home, chosen one by one",
  whatsapp: "917975398455",
  shopEmail: "sabbasgame033@gmail.com",
  formEndpoint: "https://formspree.io/f/myejjaov",
  deliveryDays: [7, 12]
};

window.AA_PRODUCTS = [
  {
    id: "masala7", cat: "kitchen", added: "2026-12-15", saleCut: 0,
    name: "360 Rotating Masala Box, 7 Compartments",
    line: "Clear lid, airtight, spoon included",
    price: 219,
    cod: true,
    tag: "Kitchen",
    images: ["assets/img/k1-1.jpg", "assets/img/k1-2.jpg", "assets/img/k1-3.jpg", "assets/img/k1-4.jpg"],
    desc: "Seven compartments in a round box that turns a full circle on its base, so the masala you want comes to you. Airtight lid, clear cover and a spoon in the middle."
  },
  {
    id: "rack2", cat: "kitchen", added: "2026-12-15", saleCut: 2,
    name: "Two-Tier Metal Spice Rack",
    line: "Two fixed tiers for masala boxes and bottles",
    price: 329,
    cod: true,
    tag: "Kitchen",
    images: ["assets/img/k2-1.jpg"],
    desc: "A two-step black metal shelf for spice jars, oil bottles and small containers. Frees the counter and lets you see everything at one look."
  },
    {
    id: "holder360", cat: "phone", added: "2026-12-15", saleCut: 2,
    name: "360 Rotating Metal Phone Holder",
    line: "Desk and kitchen stand, turns full circle",
    price: 239,
    cod: true,
    tag: "Phone & Desk",
    images: ["assets/img/p1-1.jpg"],
    desc: "A metal stand with a base that turns a full circle, so you can angle the screen towards you without lifting the phone. Holds phones and small tablets."
  },
  {
    id: "carpad", cat: "car", added: "2026-12-15", saleCut: 0,
    name: "Anti-Slip Dashboard Phone Pad",
    line: "Sits on the dashboard, no tape, no clamps",
    price: 269,
    cod: true,
    tag: "Car",
    images: ["assets/img/p4-1.jpg"],
    desc: "A weighted anti-slip pad that sits on the dashboard and holds the phone at a glanceable angle. No adhesive and no clamps, so it lifts off when you want it out of the way."
  },
  {
    id: "cushion-set-5", cat: "home", added: "2026-12-16", saleCut: 3,
    name: "Cushion Cover Set of 5, 12 x 12 inch",
    line: "Five covers, 12 x 12 inch",
    price: 279,
    cod: true,
    tag: "Home",
    images: ["assets/img/cushion-set-5-1.jpg", "assets/img/cushion-set-5-2.jpg", "assets/img/cushion-set-5-3.jpg"],
    desc: "Five cushion covers, 12 x 12 inch (30 x 30 cm), polyester, multicolour."
  },
  {
    id: "frill-cushion-16", cat: "home", added: "2026-12-16", saleCut: 2,
    name: "Frill Cushion Cover, 16 x 16 inch",
    line: "Frilled edge, 16 x 16 inch",
    price: 269,
    cod: true,
    tag: "Home",
    images: ["assets/img/frill-cushion-16-1.jpg", "assets/img/frill-cushion-16-3.jpg", "assets/img/frill-cushion-16-4.jpg"],
    desc: "Soft decorative cushion cover with a frill edge, 16 x 16 inch."
  },
  {
    id: "printed-cushion", cat: "home", added: "2026-12-16", saleCut: 0,
    name: "Printed Cushion Cover",
    line: "Two bolsters, floral print",
    price: 469,
    cod: true,
    tag: "Home",
    images: ["assets/img/printed-cushion-1.jpg", "assets/img/printed-cushion-2.jpg", "assets/img/printed-cushion-3.jpg"],
    desc: "Printed cushion cover for a sofa or bed. See the photos for the print and size."
  },
  {
    id: "grass-print-kurti", cat: "clothes", added: "2026-12-16", saleCut: 3,
    name: "Grass Print Kurti Set (S to XXXL)",
    line: "Kurti with palazzo, grass print",
    price: 379,
    cod: true,
    tag: "Clothes",
    images: ["assets/img/grass-print-kurti-1.jpg", "assets/img/grass-print-kurti-2.jpg", "assets/img/grass-print-kurti-3.jpg", "assets/img/grass-print-kurti-4.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL", "XXXL"],
    desc: "Khadi cotton kurti with bottom wear in a grass print. Available sizes: S, M, L, XL, XXL, XXXL - sets also come as top and bottom combinations (S/M, M/L, L/XL, XL/XXL, XXL/XXXL) - order karte waqt size batana."
  },
  {
    id: "pink-striped-kurti-set", cat: "clothes", added: "2026-12-16", saleCut: 1,
    name: "Pink Floral Print Kurti, Pyjama & Dupatta Set (XS to XXXL)",
    line: "Kurti, pyjama and dupatta",
    price: 389,
    cod: true,
    tag: "Clothes",
    images: ["assets/img/pink-striped-kurti-set-2.jpg", "assets/img/pink-striped-kurti-set-3.jpg"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    desc: "Pink kurti with a light floral print, matching pyjama and a plain dupatta. Daily wear. Available sizes: XS, S, M, L, XL, XXL, XXXL - order karte waqt size batana."
  },
  {
    id: "blue-embroidered-kurti-set", cat: "clothes", added: "2026-12-16", saleCut: 1,
    name: "Blue Embroidered Kurti, Palazzo & Dupatta Set (S to XXXL)",
    line: "Kurti, palazzo and dupatta",
    price: 409,
    cod: true,
    tag: "Clothes",
    images: ["assets/img/blue-embroidered-kurti-set-1.jpg", "assets/img/blue-embroidered-kurti-set-2.jpg", "assets/img/blue-embroidered-kurti-set-3.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL", "XXXL"],
    desc: "Embroidered kurti with palazzo and dupatta in blue. Available sizes: S, M, L, XL, XXL, XXXL - order karte waqt size batana."
  },
  {
    id: "rani-pink-kurti-pant", cat: "clothes", added: "2026-12-16", saleCut: 5,
    name: "Rani Pink Embroidered Kurti & Pant Set (XXS to XXXL)",
    line: "Embroidered kurti with pant",
    price: 619,
    cod: true,
    tag: "Clothes",
    images: ["assets/img/rani-pink-kurti-pant-1.jpg", "assets/img/rani-pink-kurti-pant-2.jpg", "assets/img/rani-pink-kurti-pant-3.jpg", "assets/img/rani-pink-kurti-pant-4.jpg"],
    sizes: ["XXS", "S", "M", "L", "XL", "XXL", "XXXL"],
    desc: "Rayon slub kurti and pant set in rani pink with neck embroidery and a lace border. Office or daily wear. Available sizes: XXS, S, M, L, XL, XXL, XXXL - order karte waqt size batana."
  },
  {
    id: "black-sling-bag", cat: "accessories", added: "2026-12-16", saleCut: 1,
    name: "Cream Print Crossbody Bag",
    line: "Printed body, gold clasp, woven strap",
    price: 249,
    cod: true,
    tag: "Accessories",
    images: ["assets/img/black-sling-bag-1.jpg", "assets/img/black-sling-bag-2.jpg"],
    desc: "Cream sling bag with gold-tone hardware and a woven patterned strap. About 20 cm wide, 14 cm tall and 8 cm deep."
  },
  {
    id: "shoulder-sling-bag", cat: "accessories", added: "2026-12-16", saleCut: 3,
    name: "Burgundy Flower Shoulder Bag",
    line: "Big fabric flower on the front",
    price: 249,
    cod: true,
    tag: "Accessories",
    images: ["assets/img/shoulder-sling-bag-1.jpg", "assets/img/shoulder-sling-bag-2.jpg", "assets/img/shoulder-sling-bag-3.jpg", "assets/img/shoulder-sling-bag-4.jpg"],
    desc: "Shoulder bag that also wears as a sling, with a long strap."
  },
  {
    id: "office-sling-bag", cat: "accessories", added: "2026-12-16", saleCut: 1,
    name: "Boxy Top-Handle Sling Bag",
    line: "Structured shape, short top handle",
    price: 249,
    cod: true,
    tag: "Accessories",
    images: ["assets/img/office-sling-bag-1.jpg", "assets/img/office-sling-bag-2.jpg", "assets/img/office-sling-bag-3.jpg"],
    desc: "Compact sling bag for office and daily use."
  },
  {
    id: "makeup-brush-6", cat: "beauty", added: "2026-12-16", saleCut: 1,
    name: "6-Piece Makeup Brush Set",
    line: "Six brushes, rose gold ferrules",
    price: 239,
    cod: true,
    tag: "Beauty",
    images: ["assets/img/makeup-brush-6-1.jpg", "assets/img/makeup-brush-6-3.jpg"],
    desc: "Six face and eye brushes with rose gold ferrules."
  },
  {
    id: "printed-frock", cat: "kids", added: "2026-12-16", saleCut: 1,
    name: "Printed Sleeveless Frock (0-2 Months to 8-9 Years)",
    line: "Sleeveless, printed",
    price: 279,
    cod: true,
    tag: "Kids",
    images: ["assets/img/printed-frock-1.jpg", "assets/img/printed-frock-2.jpg", "assets/img/printed-frock-3.jpg"],
    sizes: ["12-18 Months", "18-24 Months", "1-2 Years", "3-4 Years", "4-5 Years", "5-6 Years", "6-7 Years", "7-8 Years", "8-9 Years"],
    desc: "Sleeveless printed frock for girls, festive wear. Available sizes: 0-2M, 0-3M, 3-6M, 6-12M, 12-18M, 18-24M, 0-1Y, 1-2Y, 2-3Y, 3-4Y, 4-5Y, 5-6Y, 6-7Y, 7-8Y, 8-9Y - order karte waqt size batana."
  },
  {
    id: "ruffle-jacket-dress", cat: "kids", added: "2026-12-16", saleCut: 0,
    name: "Ruffle Jacket & Mesh Flare Dress (0-3 Months to 4-5 Years)",
    line: "Dress with a ruffle jacket",
    price: 349,
    cod: true,
    tag: "Kids",
    images: ["assets/img/ruffle-jacket-dress-1.jpg", "assets/img/ruffle-jacket-dress-2.jpg", "assets/img/ruffle-jacket-dress-3.jpg", "assets/img/ruffle-jacket-dress-4.jpg"],
    sizes: ["0-3 Months", "0-6 Months", "3-6 Months", "6-9 Months", "9-12 Months", "6-12 Months", "12-18 Months", "18-24 Months", "1-2 Years", "3-4 Years", "4-5 Years"],
    desc: "Baby girl dress with a ruffle trim jacket and an applique mesh flare hem. Available sizes: 0-3M, 3-6M, 6-9M, 9-12M, 12-18M, 18-24M, 1-2Y, 2-3Y, 3-4Y, 4-5Y - order karte waqt size batana."
  },
  {
    id: "tulle-party-dress", cat: "kids", added: "2026-12-16", saleCut: 1,
    name: "Pink Layered Tulle Party Dress (0-2 Months to 4-5 Years)",
    line: "Layered tulle skirt, sequins",
    price: 439,
    cod: true,
    tag: "Kids",
    images: ["assets/img/tulle-party-dress-2.jpg", "assets/img/tulle-party-dress-3.jpg"],
    sizes: ["12-18 Months", "18-24 Months", "1-2 Years", "2-3 Years", "3-4 Years", "4-5 Years"],
    desc: "Pink party dress with a layered tulle skirt, embellished bodice, sequins and ruffles. Available sizes: 0-2M, 0-3M, 6-9M, 9-12M, 12-18M, 18-24M, 0-1Y, 1-2Y, 2-3Y, 3-4Y, 4-5Y - order karte waqt size batana."
  },
  {
    id: "pinafore-dress", cat: "kids", added: "2026-12-16", saleCut: 1,
    name: "Pink Pinafore Dress (0-2 Months to 4-5 Years)",
    line: "Heart print, above the knee",
    price: 239,
    cod: true,
    tag: "Kids",
    images: ["assets/img/pinafore-dress-1.jpg", "assets/img/pinafore-dress-2.jpg", "assets/img/pinafore-dress-3.jpg", "assets/img/pinafore-dress-4.jpg"],
    sizes: ["3-6 Months", "4-6 Months", "6-9 Months", "9-12 Months", "6-12 Months", "12-18 Months", "18-24 Months", "0-1 Years", "1-2 Years", "2-3 Years", "3-4 Years", "4-5 Years"],
    desc: "Pinafore style dress with a layered skirt, above the knee, printed I love Dad and Mom. Available sizes: 0-2M, 0-3M, 3-6M, 6-9M, 9-12M, 12-18M, 18-24M, 0-1Y, 1-2Y, 2-3Y, 3-4Y, 4-5Y - order karte waqt size batana."
  },
  {
    id: "deskorg5", cat: "phone", added: "2026-12-16", saleCut: 2,
    name: "Desk Organiser with Two Pull-Out Drawers",
    line: "Pens, clips and notes in one place",
    price: 229,
    cod: true,
    tag: "Phone & Desk",
    images: ["assets/img/deskorg5-1.jpg", "assets/img/deskorg5-2.jpg", "assets/img/deskorg5-3.jpg"],
    desc: "A plastic desk tidy with open sections on top for pens, clips and notes, and two clear pull-out drawers below for the small things that get lost. Sits on a study table, office desk or dressing table. The clear drawers show what is inside without opening them."
  },
  
  {
    id: "laptopstand6", cat: "phone", added: "2026-12-16", saleCut: 2,
    name: "Foldable Aluminium Laptop Stand",
    line: "Lifts the screen, folds flat to carry",
    price: 289,
    cod: true,
    tag: "Phone & Desk",
    images: ["assets/img/laptopstand6-2.jpg"],
    desc: "A folding aluminium stand that raises a laptop to eye level and leaves space under it for air to move. The legs lock at several heights and fold flat to go into a bag. Silicone pads on the arms stop the laptop sliding."
  },
  {
    id: "lipstand", cat: "beauty", added: "2026-12-16", saleCut: 1,
    name: "Clear Acrylic Lipstick and Nail Paint Stand",
    line: "24 slots, every shade visible",
    price: 229,
    cod: true,
    tag: "Beauty",
    images: ["assets/img/lipstand-1.jpg", "assets/img/lipstand-2.jpg"],
    desc: "A clear acrylic tray divided into 24 square slots, for lipsticks, nail paints, liners and small bottles. Each slot holds one item upright, so you can see the shade from the front. Fits a dressing table or inside a drawer."
  },
  {
    id: "washbag6", cat: "beauty", added: "2026-12-16", saleCut: 3,
    name: "6-Piece Transparent Wash Bag Set",
    line: "Three sizes, zip top, carry handle",
    price: 279,
    cod: true,
    tag: "Beauty",
    images: ["assets/img/washbag6-1.jpg", "assets/img/washbag6-2.jpg"],
    desc: "Six zip pouches in three sizes, with a clear front so you can see what is inside. The fabric is water-resistant and each bag has a carry handle. For toiletries, makeup or cables in a suitcase."
  },
  {
    id: "floatshelf2", cat: "home", added: "2026-12-16", saleCut: 1,
    name: "Set of 2 Floating Wall Shelves with Figure Brackets",
    line: "Stick-on brackets, no drilling",
    price: 289,
    cod: true,
    tag: "Home",
    images: ["assets/img/floatshelf2-1.jpg", "assets/img/floatshelf2-2.jpg"],
    desc: "Two small shelves held by brackets shaped like little figures, fixed to the wall with adhesive pads. For a bathroom, kitchen or bedside wall where you want a surface without drilling. Each shelf holds small bottles, jars or a phone."
  },
  {
    id: "wallshelf17", cat: "home", added: "2026-12-16", saleCut: 3,
    name: "Floating Wall Shelves, Set of 3",
    line: "17 inch each, wall mounted",
    price: 349,
    cod: true,
    tag: "Home",
    images: ["assets/img/wallshelf17-1.jpg", "assets/img/wallshelf17-2.jpg", "assets/img/wallshelf17-3.jpg"],
    desc: "Three black floating shelves that fix to the wall with hidden brackets, so only the shelf shows. For books, plants, frames and small decor in a living room, bedroom or bathroom. Each shelf is 17 inch wide."
  },
  {
    id: "tissuebox", cat: "home", added: "2026-12-16", saleCut: 3,
    name: "Faux Leather Tissue Box Holder",
    line: "Fits a standard tissue box",
    price: 249,
    cod: true,
    tag: "Home",
    images: ["assets/img/tissuebox-1.jpg"],
    desc: "A tissue box cover in black faux leather with stitched edges and a slot on top. Holds a standard tissue box and lifts off for refilling. For a car, a desk or a bedside table."
  },
  {
    id: "woodtissue", cat: "home", added: "2026-12-16", saleCut: 0,
    name: "Wooden Tissue Box Holder",
    line: "Curved wood-grain box",
    price: 379,
    cod: true,
    tag: "Home",
    images: ["assets/img/woodtissue-1.jpg", "assets/img/woodtissue-2.jpg"],
    desc: "A tissue box holder in a curved wood-grain finish, with an oval opening on top and a side slot to check how many tissues are left. Holds a standard tissue box. For a dining table, desk or bedside."
  },
  {
    id: "caddy", cat: "kitchen", added: "2026-12-16", saleCut: 1,
    name: "Stainless Steel Kitchen Sink Caddy",
    line: "Holds soap, brush and sponge",
    price: 269,
    cod: true,
    tag: "Kitchen",
    images: ["assets/img/caddy-1.jpg", "assets/img/caddy-2.jpg", "assets/img/caddy-3.jpg", "assets/img/caddy-4.jpg"],
    desc: "A black metal caddy for the edge of the sink, with a top rail for a soap bottle and a lower basket for sponges and a brush. The open wire frame lets water drain away instead of pooling under the sponge."
  },
  {
    id: "fridge6", cat: "kitchen", added: "2026-12-16", saleCut: 5,
    name: "Set of 6 Fridge Storage Boxes",
    line: "Stackable, with a front window",
    price: 369,
    cod: true,
    tag: "Kitchen",
    images: ["assets/img/fridge6-1.jpg", "assets/img/fridge6-2.jpg", "assets/img/fridge6-3.jpg"],
    desc: "Six clear plastic boxes with lids that stack on each other, each with a small window at the front so you can see what is inside. For vegetables, fruit and leftovers in the fridge or freezer. The lids clip on and off."
  },
    {
    id: "fruitstand", cat: "kitchen", added: "2026-12-16", saleCut: 1,
    name: "Chrome Wire Fruit Basket",
    line: "Open wire bowl on three legs",
    price: 249,
    cod: true,
    tag: "Kitchen",
    images: ["assets/img/fruitstand-1.jpg", "assets/img/fruitstand-2.jpg", "assets/img/fruitstand-3.jpg", "assets/img/fruitstand-4.jpg"],
    desc: "A round basket in chrome wire with an open weave, standing on three legs. Air moves around the fruit, so it keeps longer than in a closed bowl. For the dining table, the counter or the centre table."
  },
  {
    id: "eggbasket", cat: "kitchen", added: "2026-12-16", saleCut: 3,
    name: "Double-Layer Egg Storage Box with Handle",
    line: "Two layers, carry handle",
    price: 249,
    cod: true,
    tag: "Kitchen",
    images: ["assets/img/eggbasket-1.jpg", "assets/img/eggbasket-2.jpg", "assets/img/eggbasket-3.jpg", "assets/img/eggbasket-4.jpg"],
    desc: "A clear plastic box in two layers with a lid and a folding handle, so it can be carried from the fridge to the kitchen. Eggs sit in moulded slots that stop them rolling. The same box works for fruit and vegetables."
  },
    {
    id: "foldable-two-tier", cat: "kitchen", added: "2026-12-16", saleCut: 1,
    name: "Foldable Two-Tier Spice Rack, Matte Black",
    line: "Folds flat between uses",
    price: 329,
    cod: true,
    tag: "Kitchen",
    images: ["assets/img/foldable-two-tier-1.jpg", "assets/img/foldable-two-tier-2.jpg"],
    desc: "A two-tier metal rack in matte black that folds flat when it is not in use. Holds spice jars and bottles on a counter or inside a cupboard."
  },
  {
    id: "car-mount-adjust", cat: "car", added: "2026-12-17", saleCut: 2,
    name: "Adjustable Car Phone Mount with Suction Base",
    line: "Suction base, ball joint",
    price: 359,
    cod: true,
    tag: "Car",
    images: ["assets/img/car-mount-adjust-1.jpg", "assets/img/car-mount-adjust-2.jpg"],
    desc: "A cradle on a short arm with a suction base and a ball joint, so the phone can be tilted and turned toward the driver. Fits on the dashboard or on the glass."
  },
  {
    id: "car-holder-suction", cat: "car", added: "2026-12-17", saleCut: 0,
    name: "Car Phone Holder with Adjustable Arm",
    line: "Suction base, arm tilts",
    price: 289,
    cod: true,
    tag: "Car",
    images: ["assets/img/car-holder-suction-1.jpg", "assets/img/car-holder-suction-2.jpg"],
    desc: "A cradle on a telescopic arm with a suction base for the dashboard or the windscreen. The arm extends so the phone can sit closer to the driver."
  },
  {
    id: "longneck-car", cat: "car", added: "2026-12-17", saleCut: 3,
    name: "Suction Car Phone Holder with Cradle Grips",
    line: "Suction base, adjustable cradle",
    price: 289,
    cod: true,
    tag: "Car",
    images: ["assets/img/longneck-car-1.jpg"],
    desc: "A phone cradle on a bendable neck with a suction base that fixes to the dashboard or the windscreen. The neck stays where it is bent, so the screen can face the driver."
  },
  {
    id: "magnet-car-mount", cat: "car", added: "2026-12-17", saleCut: 1,
    name: "Magnetic Car Phone Mount with Metal Plate",
    line: "Magnet holds the phone, plate included",
    price: 249,
    cod: true,
    tag: "Car",
    images: ["assets/img/magnet-car-mount-1.jpg"],
    desc: "A magnetic mount with a round metal plate that sticks to the back of a phone or its case. The phone is held by the magnet and lifts off with one hand."
  },
  {
    id: "gel-dash-holder", cat: "car", added: "2026-12-17", saleCut: 1,
    name: "Round Gel-Pad Dashboard Phone Holder",
    line: "Sticks to the dash, no clamp arms",
    price: 219,
    cod: true,
    tag: "Car",
    images: ["assets/img/gel-dash-holder-1.jpg"],
    desc: "A round holder with a gel pad that grips the dashboard and holds the phone in place without clamp arms. The phone lifts off and the pad stays stuck."
  },
  {
    id: "4-section-airtight", cat: "kitchen", added: "2026-12-18", saleCut: 5,
    name: "4-Section Airtight Food Storage Containers, Set of 2",
    line: "Two containers, four sections each",
    price: 409,
    cod: true,
    tag: "Kitchen",
    images: ["assets/img/4-section-airtight-1.jpg", "assets/img/4-section-airtight-2.jpg"],
    desc: "Two clear containers, each split into four sections, with a lid that clips down on every part. For keeping cut vegetables, dry fruit, spices or snacks apart in one box. The listing ships two."
  },
  {
    id: "4-piece-wire", cat: "kitchen", added: "2026-12-18", saleCut: 5,
    name: "4-Piece Wire Kitchen Rack Set",
    line: "Four racks, use together or apart",
    price: 409,
    cod: true,
    tag: "Kitchen",
    images: ["assets/img/4-piece-wire-1.jpg", "assets/img/4-piece-wire-2.jpg", "assets/img/4-piece-wire-3.jpg"],
    desc: "Four wire racks that stand on their own or stack, for plates, bowls, containers and bottles. The legs fold so they pack flat."
  },
  {
    id: "airtight-kitchen-storage", cat: "kitchen", added: "2026-12-18", saleCut: 0,
    name: "Airtight Kitchen Storage Jars, 1100 ml",
    line: "Clip lids, stackable",
    price: 289,
    cod: true,
    tag: "Kitchen",
    images: ["assets/img/airtight-kitchen-storage-1.jpg"],
    desc: "Clear plastic jars with clip-down lids and a silicone seal, made to stack on each other. Each holds 1100 ml, for dal, rice, flour and spices."
  },
  {
    id: "16-piece-plastic", cat: "kitchen", added: "2026-12-18", saleCut: 5,
    name: "16-Piece Plastic Spice Jar Set",
    line: "Sixteen jars, one rack",
    price: 459,
    cod: true,
    tag: "Kitchen",
    images: ["assets/img/16-piece-plastic-1.jpg", "assets/img/16-piece-plastic-2.jpg"],
    desc: "Sixteen small clear jars with lids, for spices and dry masala, in a set that stacks on the kitchen shelf or fits in a drawer."
  },
  {
    id: "desk-organizer-with", cat: "beauty", added: "2026-12-18", saleCut: 2,
    name: "Makeup and Skincare Organizer with Drawers",
    line: "Bottles and brushes, two drawers",
    price: 299,
    cod: true,
    tag: "Beauty",
    images: ["assets/img/desk-organizer-with-2.jpg"],
    desc: "A white organizer with stepped compartments on top and two drawers below, sized for skincare bottles, brushes and small make-up. Sits on a dressing table or a bathroom shelf."
  },
  {
    id: "selfie-stick-tripod", cat: "phone", added: "2026-12-19", saleCut: 0,
    name: "Selfie Stick Tripod, 80 cm",
    line: "Stick, tripod and remote in one",
    price: 259,
    cod: true,
    tag: "Phone",
    images: ["assets/img/selfie-stick-tripod-1.jpg", "assets/img/selfie-stick-tripod-2.jpg", "assets/img/selfie-stick-tripod-3.jpg", "assets/img/selfie-stick-tripod-4.jpg"],
    desc: "A phone clamp on a stick that folds out into a small tripod. The Bluetooth remote pairs with the phone, so you can step back and shoot without touching it."
  },
  {
    id: "phone-tripod-7ft", cat: "phone", added: "2026-12-19", saleCut: 5,
    name: "Phone Tripod Stand, 7 ft",
    line: "Stretches to 210 cm",
    price: 409,
    cod: true,
    tag: "Phone",
    images: ["assets/img/phone-tripod-7ft-1.jpg", "assets/img/phone-tripod-7ft-2.jpg", "assets/img/phone-tripod-7ft-3.jpg", "assets/img/phone-tripod-7ft-4.jpg"],
    desc: "A tall tripod for a phone, for video calls, reels or online classes. The legs fold flat for storage and the centre column pulls up to 210 cm."
  },
  {
    id: "cable-ties-50", cat: "desk", added: "2026-12-19", saleCut: 0,
    name: "50-Piece Hook and Loop Cable Ties",
    line: "Reusable straps, cut to length",
    price: 199,
    cod: true,
    tag: "Desk",
    images: ["assets/img/cable-ties-50-1.jpg", "assets/img/cable-ties-50-2.jpg", "assets/img/cable-ties-50-3.jpg", "assets/img/cable-ties-50-4.jpg"],
    desc: "Fifty reusable hook and loop straps on a roll. Cut one to length, wrap it round a cable or a charger, and open it again when you need to."
  },
  {
    id: "cable-box-7", cat: "desk", added: "2026-12-19", saleCut: 1,
    name: "Cable Organizer Box, 7 Slots",
    line: "Chargers and cables in one box",
    price: 299,
    cod: true,
    tag: "Desk",
    images: ["assets/img/cable-box-7-1.jpg", "assets/img/cable-box-7-2.jpg", "assets/img/cable-box-7-3.jpg", "assets/img/cable-box-7-4.jpg"],
    desc: "A lidded box with seven slots inside, for keeping chargers, adapters and cable ends apart. The lid closes flat and the box stacks."
  },
  {
    id: "cord-holder-2", cat: "desk", added: "2026-12-19", saleCut: 0,
    name: "2-Piece Cord Holder",
    line: "Keeps appliance cords off the counter",
    price: 199,
    cod: true,
    tag: "Desk",
    images: ["assets/img/cord-holder-2-1.jpg", "assets/img/cord-holder-2-2.jpg", "assets/img/cord-holder-2-3.jpg", "assets/img/cord-holder-2-4.jpg"],
    desc: "Two silicone clips that stick to a counter or a table edge and hold a cord where you leave it, so the plug end stays within reach."
  },
  {
    id: "desk-lamp-touch", cat: "desk", added: "2026-12-20", saleCut: 3,
    name: "LED Study Lamp, Touch Dimming",
    line: "Three brightness levels, bendy neck",
    price: 269,
    cod: true,
    tag: "Desk",
    images: ["assets/img/desk-lamp-touch-1.jpg", "assets/img/desk-lamp-touch-2.jpg", "assets/img/desk-lamp-touch-3.jpg"],
    desc: "A desk lamp on a flexible neck that bends where you want the light. Touch the base to step through three brightness levels. Charges over USB, so it works away from a plug."
  },
  {
    id: "drawer-organizer-8", cat: "desk", added: "2026-12-20", saleCut: 2,
    name: "Drawer Organiser Set of 8",
    line: "Eight trays, mix and match",
    price: 249,
    cod: true,
    tag: "Desk",
    images: ["assets/img/drawer-organizer-8-1.jpg", "assets/img/drawer-organizer-8-2.jpg"],
    desc: "Eight shallow plastic trays in different sizes that sit inside a drawer, so pens, clips, cutlery or makeup each get a place. Lift one out without disturbing the rest."
  },
  {
    id: "shelf-liner-daisy", cat: "home", added: "2026-12-20", saleCut: 1,
    name: "Daisy Print Shelf Liner, 45 x 160 cm",
    line: "Roll, cut to fit",
    price: 209,
    cod: true,
    tag: "Home",
    images: ["assets/img/shelf-liner-daisy-1.jpg", "assets/img/shelf-liner-daisy-2.jpg"],
    desc: "A roll of printed non-slip liner for shelves and drawers. Cut it to size with scissors, wipe it clean, and it stops jars and clothes from sliding."
  },
  {
    id: "sunglasses-rimless", cat: "accessories", added: "2026-12-20", saleCut: 0,
    name: "Rimless Sunglasses, Gold Frame",
    line: "UV protected, metal arms",
    price: 229,
    cod: true,
    tag: "Accessories",
    images: ["assets/img/sunglasses-rimless-1.jpg", "assets/img/sunglasses-rimless-2.jpg", "assets/img/sunglasses-rimless-3.jpg"],
    desc: "Rimless square lenses on thin gold metal arms, with UV-protected lenses for daylight. Fold flat into a bag."
  },
  {
    id: "hair-ties-set", cat: "accessories", added: "2026-12-21", saleCut: 2,
    name: "Hair Ties, Multi-Colour Set",
    line: "Mixed scrunchies, some with pearls",
    price: 239,
    cod: true,
    tag: "Accessories",
    images: ["assets/img/hair-ties-set-1.jpg", "assets/img/hair-ties-set-2.jpg", "assets/img/hair-ties-set-3.jpg"],
    desc: "A box of soft scrunchies in mixed colours, some plain and some with a row of pearls. Gentle enough to tie a ponytail without pulling, and they hold a braid end in place."
  },
  {
    id: "pearl-necklace-set", cat: "accessories", added: "2026-12-21", saleCut: 3,
    name: "Pearl Necklace and Earring Set",
    line: "Single line of pearls, gold finish",
    price: 259,
    cod: true,
    tag: "Accessories",
    images: ["assets/img/pearl-necklace-set-1.jpg", "assets/img/pearl-necklace-set-2.jpg", "assets/img/pearl-necklace-set-3.jpg", "assets/img/pearl-necklace-set-4.jpg"],
    desc: "A single line of pearls with a small gold-finish drop, and a pair of matching earrings. Sits close to the neck, so it wears with a plain kurta or a shirt collar."
  },
  {
    id: "pearl-earrings-9", cat: "accessories", added: "2026-12-22", saleCut: 1,
    name: "Pearl Earrings, 9 Pairs",
    line: "Hoops, drops and studs",
    price: 209,
    cod: true,
    tag: "Accessories",
    images: ["assets/img/pearl-earrings-9-1.jpg", "assets/img/pearl-earrings-9-2.jpg", "assets/img/pearl-earrings-9-3.jpg"],
    desc: "Nine pairs of gold-finish earrings on cards: hoops, drops and small studs, most with a pearl or a crystal. A different pair for each day of the week, and two spare."
  },
  {
    id: "wood-headphone-stand", cat: "desk", added: "2026-12-23", saleCut: 2,
    name: "Wooden Headphone Stand",
    line: "Walnut finish, holds one headset",
    price: 269,
    cod: true,
    tag: "Desk",
    images: ["assets/img/wood-headphone-stand-1.jpg", "assets/img/wood-headphone-stand-2.jpg", "assets/img/wood-headphone-stand-3.jpg", "assets/img/wood-headphone-stand-4.jpg"],
    desc: "A wooden stand that holds a headset by the band, so it sits up on the desk instead of lying in a heap. Wide base, and the wood grain makes it look like furniture rather than a gadget."
  },
  {
    id: "phone-chain-strap", cat: "phone", added: "2026-12-23", saleCut: 2,
    name: "Pearl Phone Chain Strap",
    line: "Crossbody chain for a phone case",
    price: 259,
    cod: true,
    tag: "Phone",
    images: ["assets/img/phone-chain-strap-1.jpg", "assets/img/phone-chain-strap-2.jpg", "assets/img/phone-chain-strap-3.jpg"],
    desc: "A beaded chain that clips to a phone case and goes across the body, so the phone hangs at the hip instead of in a hand. The beads are pearl-look with small coloured charms."
  },
  {
    id: "metal-bookends", cat: "desk", added: "2026-12-24", saleCut: 1,
    name: "Metal Bookends, Pair",
    line: "Heavy steel, black",
    price: 279,
    cod: true,
    tag: "Desk",
    images: ["assets/img/metal-bookends-1.jpg", "assets/img/metal-bookends-2.jpg"],
    desc: "A pair of black steel bookends that hold a row of books upright on a shelf or a desk. The bases slide under the books and the weight does the rest, so nothing leans."
  },
  {
    id: "shoe-rack-3", cat: "home", added: "2026-12-25", saleCut: 3,
    name: "Three-Tier Shoe Rack",
    line: "Metal pipes, holds nine pairs",
    price: 249,
    cod: true,
    tag: "Home",
    images: ["assets/img/shoe-rack-3-1.jpg", "assets/img/shoe-rack-3-2.jpg"],
    desc: "A three-tier rack of white metal pipes with black plastic joints, holding about three pairs a shelf. It pushes together without tools and pulls apart again for moving."
  },
  {
    id: "wall-clock-round", cat: "home", added: "2026-12-28", saleCut: 0,
    name: "Round Wall Clock, 8 inch",
    line: "Glass front, black hands",
    price: 229,
    cod: true,
    tag: "Home",
    images: ["assets/img/wall-clock-round-1.jpg", "assets/img/wall-clock-round-2.jpg", "assets/img/wall-clock-round-3.jpg"],
    desc: "A round wall clock with a plain white dial, black numerals and a glass front. Runs on one AA cell and hangs on a single nail."
  },
  {
    id: "tealight-holders-2", cat: "home", added: "2026-12-30", saleCut: 3,
    name: "Crystal Tealight Holder, Pair",
    line: "Two gold holders with a cut-glass shade",
    price: 249,
    cod: true,
    tag: "Home",
    images: ["assets/img/tealight-holders-2-1.jpg", "assets/img/tealight-holders-2-2.jpg"],
    desc: "Two tealight holders, each with a gold metal stem and a cut-glass shade that throws a pattern of light on the wall. They take a standard tealight candle. Sold as a pair."
  },
  {
    id: "terracotta-planter", cat: "home", added: "2026-12-30", saleCut: 3,
    name: "Terracotta Table Planter",
    line: "Hand-painted, for a desk or a sill",
    price: 239,
    cod: true,
    tag: "Home",
    images: ["assets/img/terracotta-planter-1.jpg", "assets/img/terracotta-planter-2.jpg"],
    desc: "A terracotta pot for a table, a desk or a window sill, with a white pattern painted around it. It has a drainage hole at the base, so a plant can go straight in. Plant not included."
  },
  {
    id: "bath-shelf-9in1", cat: "home", added: "2026-12-30", saleCut: 3,
    name: "Bathroom Shelf, Soap Dish and Tumbler Holder",
    line: "Nine holders on one steel plate",
    price: 229,
    cod: true,
    tag: "Home",
    images: ["assets/img/bath-shelf-9in1-1.jpg", "assets/img/bath-shelf-9in1-2.jpg", "assets/img/bath-shelf-9in1-3.jpg"],
    desc: "One stainless steel plate that holds the soap, four toothbrushes, a tumbler, a razor and two soap dishes, so the bathroom shelf stops being three separate things. It fixes to the wall with the screws in the pack."
  },
  {
    id: "key-stand-flute", cat: "home", added: "2026-12-30", saleCut: 1,
    name: "Key Stand with Six Hooks",
    line: "Antique brass finish, six hooks",
    price: 229,
    cod: true,
    tag: "Home",
    images: ["assets/img/key-stand-flute-1.jpg", "assets/img/key-stand-flute-2.jpg"],
    desc: "A wall-mounted key stand with six hooks on a brass-finish bar, so keys, a bottle opener and a lanyard all hang in one place by the door. Fixes with the screws in the pack."
  },
  {
    id: "jewellery-box-2layer", cat: "beauty", added: "2026-12-30", saleCut: 3,
    name: "Jewellery Box, Two Layers",
    line: "Ring rolls, trays and a mirror",
    price: 269,
    cod: true,
    tag: "Beauty",
    images: ["assets/img/jewellery-box-2layer-1.jpg", "assets/img/jewellery-box-2layer-2.jpg"],
    desc: "A two-layer jewellery box with ring rolls in the top tray, small compartments for earrings and a deeper well under the tray for chains and bangles. The lid has a mirror inside and the outside is leather-look."
  },
  {
    id: "toiletry-bag-hanging", cat: "beauty", added: "2026-12-30", saleCut: 3,
    name: "Hanging Toiletry Bag",
    line: "Unzips into a hanging shelf",
    price: 239,
    cod: true,
    tag: "Beauty",
    images: ["assets/img/toiletry-bag-hanging-1.jpg", "assets/img/toiletry-bag-hanging-2.jpg", "assets/img/toiletry-bag-hanging-3.jpg", "assets/img/toiletry-bag-hanging-4.jpg"],
    desc: "A travel wash bag that opens out and hangs from a hook, so bottles stand upright instead of being dug out of a bundle. The front section unzips flat, mesh pockets hold brushes, tubes and a razor, and it zips shut into a flat case with a carry handle. Nylon, wipes clean."
  },
  {
    id: "wardrobe-box-2", cat: "home", added: "2026-12-30", saleCut: 5,
    name: "Wardrobe Storage Boxes, Set of 2",
    line: "Fold flat when empty, stack two high",
    price: 369,
    cod: true,
    tag: "Home",
    images: ["assets/img/wardrobe-box-2-1.jpg", "assets/img/wardrobe-box-2-2.jpg"],
    desc: "Two canvas boxes with lids that fold flat when empty, so they sit on a wardrobe top or under a bed and take no room when not in use. Each is about 15 inches long and 9.5 inches high, with a label slot at the front and a lid that lifts off."
  },
  {
    id: "laundry-basket-lid", cat: "home", added: "2026-12-30", saleCut: 3,
    name: "Laundry Basket with Lid",
    line: "Non-woven, 75 litre, folds flat",
    price: 329,
    cod: true,
    tag: "Home",
    images: ["assets/img/laundry-basket-lid-1.jpg", "assets/img/laundry-basket-lid-2.jpg", "assets/img/laundry-basket-lid-3.jpg", "assets/img/laundry-basket-lid-4.jpg"],
    desc: "A tall laundry basket with a lid that keeps the washing out of sight. It is stiffened non-woven fabric with a handle on each side, holds about 75 litres, and folds flat when it is empty. The lid lifts off and sits flat on top, and the inside wipes clean."
  },
  {
    id: "bedsheet-king-3pc", cat: "home", added: "2026-12-30", saleCut: 5,
    name: "King Bedsheet with 2 Pillow Covers",
    line: "Purple print, 3 pieces",
    price: 349,
    cod: true,
    tag: "Home",
    images: ["assets/img/bedsheet-king-3pc-1.jpg", "assets/img/bedsheet-king-3pc-2.jpg", "assets/img/bedsheet-king-3pc-3.jpg", "assets/img/bedsheet-king-3pc-4.jpg"],
    desc: "A king size bedsheet in a printed purple pattern, with two matching pillow covers, so the whole bed is done in one go. The cotton is light, the print runs edge to edge and there is a border along both sides. Three pieces in the pack: one bedsheet and two pillow covers."
  },
  {
    id: "wall-mirror-macrame", cat: "home", added: "2026-12-31", saleCut: 3,
    name: "Macrame Wall Mirror, Round",
    line: "10 inch, knotted cotton rope",
    price: 339,
    cod: true,
    tag: "Home",
    images: ["assets/img/wall-mirror-macrame-1.jpg"],
    desc: "A round wall mirror framed in knotted cotton rope, with a fan of fringe around the edge. It hangs from a loop at the top, and at about 10 inches across it suits a small wall, a bedside or a hallway. The glass is plain, so it is a mirror first and a decoration second."
  },
  {
    id: "mug-duck", cat: "home", added: "2026-12-31", saleCut: 5,
    name: "Duck Ceramic Mug",
    line: "Sleepy duck face, single mug",
    price: 279,
    cod: true,
    tag: "Home",
    images: ["assets/img/mug-duck-1.jpg", "assets/img/mug-duck-2.jpg", "assets/img/mug-duck-3.jpg", "assets/img/mug-duck-4.jpg"],
    desc: "A ceramic mug with a sleepy duck face moulded into the side: closed eyes, an orange beak and two little feet. The handle is a plain loop and the glaze is off-white. One mug in the pack, for tea, coffee or hot chocolate."
  },
  {
    id: "desk-mat-contour", cat: "phone", added: "2027-01-01", saleCut: 2,
    name: "Desk Mat, 23 x 11 inch",
    line: "Contour print, stitched edge",
    price: 239,
    cod: true,
    tag: "Phone & Desk",
    images: ["assets/img/desk-mat-contour-1.jpg"],
    desc: "A wide desk mat that goes under a keyboard and mouse, 23 by 11 inches, so the desk surface is one flat piece instead of a small pad. The print is a black contour map with a fine white line, and the edge is stitched so it does not fray. It rolls up to carry and wipes clean."
  },
  {
    id: "desk-pen-stand-globe", cat: "desk", added: "2027-01-02", saleCut: 3,
    name: "Desk Pen Stand with Globe and Calendar",
    line: "Acrylic, with pen and flag",
    price: 299,
    cod: true,
    tag: "Desk",
    images: ["assets/img/desk-pen-stand-globe-2.jpg", "assets/img/desk-pen-stand-globe-3.jpg", "assets/img/desk-pen-stand-globe-1.jpg", "assets/img/desk-pen-stand-globe-4.jpg"],
    desc: "A black acrylic caddy that keeps a desk tidy: two pen cups at the back, a small globe and a dated calendar block on the front, a slot for a phone or cards, and a little tray for clips and pins. Comes with a pen and a small flag. Wipes clean."
  },
];
