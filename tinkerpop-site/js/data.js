/* ============================================================
   EDIT THIS FILE to change what shows on the website.
   No coding needed beyond copying/pasting a block and changing text.

   HOW PAYMENT WORKS (Square, no monthly fee):
   1. In Square Dashboard -> Payments -> Payment Links -> Create link
      (one-time-payment or "Quick pay" link per product / workshop).
   2. Copy the link (looks like https://square.link/u/XXXXXX)
   3. Paste it into the `payLink` field below.
   Customers click "Buy" -> pay on Square's secure page -> money and
   receipt land in the same Square account you already use.
   ============================================================ */

window.SITE = {
  name: "Tinkerpop Studio",
  email: "hello@tinkerpopstudio.com",        // TODO: your real email
  instagram: "https://instagram.com/",         // TODO: your link
  facebook: "https://facebook.com/",           // TODO: your link
  location: "Your city, State",                // TODO
};

/* ---------- PRODUCTS ----------
   category: any word you like; filter buttons are made automatically.
   image: path like "images/products/mug.jpg" (leave "" to show an emoji tile)
   soldOut: true hides the Buy button.                                   */
window.PRODUCTS = [
  { id:"p1", name:"Sample Product One",   category:"Prints",  price:25.00,
    desc:"Replace me with your real product description.", image:"", emoji:"🎨",
    c1:"#f6c445", c2:"#e8634a", payLink:"", soldOut:false },
  { id:"p2", name:"Sample Product Two",   category:"Kits",    price:40.00,
    desc:"Replace me with your real product description.", image:"", emoji:"🧵",
    c1:"#7fd6c8", c2:"#2f9e8f", payLink:"", soldOut:false },
  { id:"p3", name:"Sample Product Three", category:"Kits",    price:18.50,
    desc:"Replace me with your real product description.", image:"", emoji:"✂️",
    c1:"#c7b6f5", c2:"#7b5fd1", payLink:"", soldOut:false },
  { id:"p4", name:"Sample Product Four",  category:"Prints",  price:12.00,
    desc:"Replace me with your real product description.", image:"", emoji:"🖍️",
    c1:"#ffd0c2", c2:"#e8634a", payLink:"", soldOut:true },
];

/* ---------- WORKSHOPS / EVENTS ----------
   date: "YYYY-MM-DD" (past dates are hidden automatically)
   spots: number left (set 0 for full). One Square payment link per workshop.  */
window.EVENTS = [
  { id:"e1", title:"Sample Workshop: Intro Session", date:"2027-01-18", time:"2:00 PM - 4:00 PM",
    place:"Tinkerpop Studio", price:45.00, spots:8,
    desc:"Replace me with your workshop description. Materials included.", payLink:"" },
  { id:"e2", title:"Sample Workshop: Family Day", date:"2027-02-06", time:"10:00 AM - 12:00 PM",
    place:"Tinkerpop Studio", price:30.00, spots:3,
    desc:"Replace me with your workshop description.", payLink:"" },
];

/* ---------- GALLERY ----------
   src: "images/gallery/photo1.jpg" (leave "" for an emoji tile)            */
window.GALLERY = [
  { src:"", emoji:"🎨", c1:"#f6c445", c2:"#e8634a", caption:"Sample gallery item" },
  { src:"", emoji:"🧶", c1:"#7fd6c8", c2:"#2f9e8f", caption:"Sample gallery item" },
  { src:"", emoji:"🖌️", c1:"#c7b6f5", c2:"#7b5fd1", caption:"Sample gallery item" },
  { src:"", emoji:"✨", c1:"#ffd0c2", c2:"#e8634a", caption:"Sample gallery item" },
  { src:"", emoji:"🪡", c1:"#f6c445", c2:"#2f9e8f", caption:"Sample gallery item" },
  { src:"", emoji:"🎁", c1:"#c7b6f5", c2:"#e8634a", caption:"Sample gallery item" },
];
