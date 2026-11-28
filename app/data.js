// DealCheck data — every deal below was read from the named deals source on
// Nov 27, 2026 (about 3:00 PM CST). Sale and usual prices are exactly as the
// source showed them; the discount is (usual - sale) / usual, rounded.
// "link" goes to the product at the store where the article's own link
// resolved to one; otherwise it is the store's search for that product.
// Verdicts: new-low (lowest price tracked), strong (a real cut),
// routine (a small cut on a rarely discounted item), inflated (the list
// price itself is puffed up, so the % off overstates the saving).

export const CHECKED = "Nov 27, 2026 · 3:00 PM CST";

export const SOURCES = {
  mac: { name: "9to5Mac", article: "Best Apple Black Friday deals now live", url: "https://9to5mac.com/2026/11/19/best-apple-black-friday-deals-now-live/", updated: "Nov 23, 2026" },
  cnnw: { name: "CNN Underscored", article: "Black Friday is already underway at Walmart", url: "https://www.cnn.com/2026/11/24/cnn-underscored/deals/walmart-black-friday-deals-2026-11-23", updated: "Nov 24, 2026" },
  comicA: { name: "ComicBook.com", article: "Amazon's Massive Black Friday Week Sale is Live", url: "https://comicbook.com/crate/amazon-early-black-friday-sale-2026", updated: "Nov 19, 2026" },
  comicW: { name: "ComicBook.com", article: "Walmart Early Black Friday Deals Are Here", url: "https://comicbook.com/crate/walmart-early-black-friday-deals-2026/", updated: "Nov 12, 2026" },
  mash: { name: "Mashable", article: "The 163 best Black Friday deals", url: "https://houstonnewsnetwork.com/the-163-best-black-friday-deals-we-found-the-biggest-discounts-on-apple-lego-kindle-and-sony-favorites", updated: "Nov 26, 2026" },
  yahoo: { name: "Yahoo Shopping", article: "Early Black Friday Deals: Top Discounts Before Nov. 27", url: "https://news.quantosei.com/2026/11/23/early-black-friday-deals-top-discounts-before-nov-27/", updated: "Nov 22, 2026" },
  dealnews: { name: "DealNews", article: "Appliance Deals & Appliance Sales", url: "https://www.dealnews.com/c304/Home-Garden/Appliances/f1912/Smart-Home/", updated: "Nov 26, 2026" },
  niche: { name: "Niche Tech Work", article: "Top 10 Black Friday Tech Deals 2026", url: "https://nichetechwork.wordpress.com/2026/11/20/top-10-black-friday-tech-deals-2026-what-to-buy-before-theyre-gone/", updated: "Nov 20, 2026" },
  buzz: { name: "BuzzFeed Shopping", article: "Top Early Amazon Black Friday Deals", url: "https://www.buzzfeed.com/maitlandquitmeyer/all-the-best-early-black-friday-deals-at-amazon", updated: "Nov 20, 2026" },
  kohls: { name: "Kohl's Black Friday guide", article: "Kohl's Black Friday 2026: Deals and Kohl's Cash Tips", url: "https://www.simplysaleswithalyssaandsarah.com/kohls-black-friday/", updated: "Nov 21, 2026" },
};

// id, name, category, store, sale, usual, off%, verdict, why, source key, store link
export const DEALS = [
  { id: "airpods-pro-3-amz", name: "Apple AirPods Pro 3", cat: "Audio", store: "Amazon", sale: 149, usual: 249, off: 40, verdict: "new-low", why: "Now $149 — The Shortcut and techresearchonline both list it at $149 for Black Friday, matching Walmart. Lowest price yet.", src: "mac", link: "https://link.amazon/B07k0CEGA", checked: "Nov 28, 2026 · 10:00 AM CST" },
  { id: "airpods-pro-3-wmt", name: "Apple AirPods Pro 3", cat: "Audio", store: "Walmart", sale: 149, usual: 249, off: 40, verdict: "new-low", why: "Lowest tracked anywhere today — CNN calls it 'a legitimate steal'. Amazon and Best Buy now match this $149.", src: "cnnw", link: "https://www.walmart.com/search?q=airpods+pro+3" },
  { id: "airpods-max-2", name: "Apple AirPods Max 2", cat: "Audio", store: "Amazon", sale: 419, usual: 549, off: 24, verdict: "strong", why: "$130 off the $549 list price.", src: "mac", link: "https://link.amazon/B01Hntsu2" },
  { id: "airtag-2", name: "Apple AirTag 2 (1-pack)", cat: "Tech", store: "Amazon", sale: 23, usual: 29, off: 21, verdict: "new-low", why: "Matching its all-time low.", src: "mac", link: "https://link.amazon/B0c19EjwW" },
  { id: "watch-s12-amz", name: "Apple Watch Series 12 GPS 42mm", cat: "Tech", store: "Amazon", sale: 329, usual: 399, off: 18, verdict: "new-low", why: "Lowest price ever at Amazon on the Series 12 line, which launched in September — but Walmart has it for $299 and Target for $299.99.", src: "mac", link: "https://www.amazon.com/dp/B0HJB63G4M" },
  { id: "watch-s12-wmt", name: "Apple Watch Series 12 GPS 42mm", cat: "Tech", store: "Walmart", sale: 299, usual: 399, off: 25, verdict: "new-low", why: "$30 less than Amazon's $329 for the same watch, the same day.", src: "cnnw", link: "https://www.walmart.com/search?q=apple+watch+series+12+42mm" },
  { id: "watch-se3", name: "Apple Watch SE 3 GPS 40mm", cat: "Tech", store: "Amazon", sale: 199, usual: 249, off: 20, verdict: "strong", why: "$50 off list on the new budget Watch.", src: "mac", link: "https://www.amazon.com/s?k=apple+watch+se+3+40mm" },
  { id: "macbook-air-m5", name: "Apple MacBook Air 13-inch (M5, 16GB/512GB)", cat: "Tech", store: "Amazon", sale: 999, usual: 1299, off: 23, verdict: "strong", why: "$300 off; the lowest price yet on the M5 Air — Best Buy has it for $1,049.", src: "mac", link: "https://link.amazon/B0geJg6Ex", checked: "Nov 28, 2026 · 10:00 AM CST" },
  { id: "macbook-neo", name: "Apple MacBook Neo 256GB", cat: "Tech", store: "Amazon", sale: 650, usual: 700, off: 7, verdict: "routine", why: "A rare discount on the Neo — but only 7% off.", src: "mac", link: "https://www.amazon.com/s?k=macbook+neo+256gb" },
  { id: "macbook-pro-m6", name: "Apple MacBook Pro 14-inch (M6, 16GB/1TB)", cat: "Tech", store: "Amazon", sale: 1849, usual: 1999, off: 8, verdict: "new-low", why: "All-time low on the brand-new M6 Pro — but only 8% off.", src: "mac", link: "https://www.amazon.com/s?k=macbook+pro+14+m6+16gb+1tb" },
  { id: "apple-tv-4k", name: "Apple TV 4K (4th generation)", cat: "Tech", store: "Amazon", sale: 289, usual: 299, off: 3, verdict: "routine", why: "Just $10 off — barely a deal at all.", src: "mac", link: "https://www.amazon.com/s?k=apple+tv+4k+4th+generation" },
  { id: "studio-display", name: "Apple Studio Display (standard glass)", cat: "Tech", store: "Amazon", sale: 1399, usual: 1599, off: 13, verdict: "strong", why: "$200 off the $1,599 list.", src: "mac", link: "https://www.amazon.com/s?k=apple+studio+display" },
  { id: "mac-mini-m6", name: "Apple Mac mini (M6, 16GB/256GB)", cat: "Tech", store: "Amazon", sale: 779, usual: 899, off: 13, verdict: "strong", why: "$120 off list on the new M6 mini.", src: "mac", link: "https://www.amazon.com/s?k=mac+mini+m6+16gb+256gb" },
  { id: "sony-xm5-amz", name: "Sony WH-1000XM5 Noise-Cancelling Headphones", cat: "Audio", store: "Amazon", sale: 198, usual: 399.99, off: 50, verdict: "strong", why: "Half price on Sony's flagship ANC headphones.", src: "comicA", link: "https://www.amazon.com/s?k=sony+wh-1000xm5" },
  { id: "sony-xm5-bby", name: "Sony WH-1000XM5 Noise-Cancelling Headphones", cat: "Audio", store: "Best Buy", sale: 169, usual: 399.99, off: 58, verdict: "new-low", why: "Cheaper than Amazon's $198 for the same headphones today.", src: "niche", link: "https://www.bestbuy.com/site/searchpage.jsp?st=sony+wh-1000xm5" },
  { id: "beats-solo4-wmt", name: "Beats Solo 4 Wireless Headphones", cat: "Audio", store: "Walmart", sale: 69, usual: 199, off: 65, verdict: "strong", why: "65% off list — the cheapest Solo 4 anywhere today.", src: "comicW", link: "https://www.walmart.com/search?q=beats+solo+4" },
  { id: "beats-solo4-amz", name: "Beats Solo 4 Wireless Headphones", cat: "Audio", store: "Amazon", sale: 99.95, usual: 199.95, off: 50, verdict: "strong", why: "Half price — but Walmart has the same pair for $69.", src: "comicA", link: "https://www.amazon.com/s?k=beats+solo+4" },
  { id: "beats-studio-pro-wmt", name: "Beats Studio Pro Over-Ear Headphones", cat: "Audio", store: "Walmart", sale: 99, usual: 299.99, off: 67, verdict: "new-low", why: "Cheaper than Amazon's $149.95 for the same pair today. Usual $299.99 is Amazon's was-price for this pair (ComicBook.com).", src: "cnnw", link: "https://www.walmart.com/search?q=beats+studio+pro" },
  { id: "beats-studio-pro", name: "Beats Studio Pro Over-Ear Headphones", cat: "Audio", store: "Amazon", sale: 149.95, usual: 299.99, off: 50, verdict: "strong", why: "Half price; Walmart lists the same pair at $99.", src: "comicA", link: "https://www.amazon.com/s?k=beats+studio+pro" },
  { id: "echo-dot", name: "Amazon Echo Dot (newest model)", cat: "Audio", store: "Amazon", sale: 44.99, usual: 79.99, off: 44, verdict: "strong", why: "Doorbuster: 44% off, live for Black Friday Week.", src: "comicA", link: "https://www.amazon.com/s?k=echo+dot" },
  { id: "kindle-paperwhite", name: "Amazon Kindle Paperwhite 16GB (2024)", cat: "Tech", store: "Amazon", sale: 129.99, usual: 199.99, off: 35, verdict: "strong", why: "$70 off the list price.", src: "comicA", link: "https://www.amazon.com/s?k=kindle+paperwhite+16gb" },
  { id: "hisense-e7-65", name: "Hisense 65-inch E7 QLED 4K TV", cat: "TV", store: "Amazon", sale: 499.99, usual: 999.99, off: 50, verdict: "strong", why: "Half price on a 65-inch QLED — Mashable's budget TV pick.", src: "mash", link: "https://www.amazon.com/s?k=hisense+65+e7+qled+tv" },
  { id: "tcl-75-qled", name: "TCL 75-inch QLED 4K TV", cat: "TV", store: "Amazon", sale: 1397.99, usual: 2999.99, off: 53, verdict: "strong", why: "53% off — Mashable's splurge TV pick, $1,602 saved.", src: "mash", link: "https://www.amazon.com/s?k=tcl+75+qled+4k+tv" },
  { id: "dyson-v9", name: "Dyson V9 Motorbar Cordless Vacuum", cat: "Home", store: "Walmart", sale: 270, usual: 600, off: 55, verdict: "strong", why: "55% off — and the same $270 at Amazon and Target, so the price is real.", src: "yahoo", link: "https://www.walmart.com/search?q=dyson+v9+motorbar" },
  { id: "roomba-105", name: "iRobot Roomba 105 Robot Vacuum & Mop Combo", cat: "Home", store: "Amazon", sale: 169, usual: 320, off: 47, verdict: "new-low", why: "Matches its Amazon all-time low.", src: "yahoo", link: "https://www.amazon.com/s?k=irobot+roomba+105+combo" },
  { id: "shark-navigator", name: "Shark Navigator Robot Vacuum & Mop (self-emptying)", cat: "Home", store: "Best Buy", sale: 199.99, usual: 699.99, off: 71, verdict: "strong", why: "71% off list in Best Buy's Black Friday vacuum deals.", src: "dealnews", link: "https://www.bestbuy.com/site/searchpage.jsp?st=shark+navigator+robot+vacuum+mop" },
  { id: "roborock-saros20", name: "Roborock Saros 20 Robot Cleaner", cat: "Home", store: "Amazon", sale: 990, usual: 1600, off: 38, verdict: "strong", why: "$610 off the flagship Roborock with 36,000 Pa suction.", src: "mac", link: "https://amzn.to/4iPtbol" },
  { id: "kitchenaid-mixer", name: "KitchenAid Artisan Stand Mixer", cat: "Kitchen", store: "Amazon", sale: 349.95, usual: 499.95, off: 30, verdict: "strong", why: "Best price in over a year in most colors.", src: "buzz", link: "https://www.amazon.com/s?k=kitchenaid+artisan+stand+mixer" },
  { id: "ninja-airfryer", name: "Ninja Air Fryer Pro 4-in-1, 5 qt.", cat: "Kitchen", store: "Kohl's", sale: 89.99, usual: 129.99, off: 31, verdict: "strong", why: "31% off; checked at Kohl's on Nov 21.", src: "kohls", link: "https://www.kohls.com/search.jsp?search=ninja+air+fryer+pro+4-in-1" },
  { id: "keurig-classic", name: "Keurig K-Classic Coffee Maker", cat: "Kitchen", store: "Kohl's", sale: 107.99, usual: 179.99, off: 40, verdict: "strong", why: "40% off the classic brewer.", src: "kohls", link: "https://www.kohls.com/search.jsp?search=keurig+k-classic" },
  { id: "switch2-bundle", name: "Nintendo Switch 2 + Mario Kart World Bundle", cat: "Gaming", store: "Walmart", sale: 499.99, usual: 549.99, off: 9, verdict: "routine", why: "Rarely discounted at all — but only $50 off.", src: "niche", link: "https://www.walmart.com/search?q=nintendo+switch+2+mario+kart+world+bundle" },
  { id: "dualsense", name: "PlayStation DualSense Wireless Controller", cat: "Gaming", store: "Amazon", sale: 54.99, usual: 74.99, off: 27, verdict: "strong", why: "$20 off the standard controller; Walmart lists it at $54.", src: "comicA", link: "https://www.amazon.com/s?k=playstation+dualsense+wireless+controller" },
  { id: "ipad-a16-wmt", name: "Apple iPad 11-inch (A16, 128GB)", cat: "Tech", store: "Walmart", sale: 379, usual: 449, off: 16, verdict: "routine", why: "Watch out: this iPad launched at $349 — today's $379 is above its launch price.", src: "niche", link: "https://www.walmart.com/search?q=apple+ipad+11+inch+a16" },
  { id: "samsung-990pro", name: "Samsung 990 PRO 2TB NVMe SSD", cat: "Tech", store: "Amazon", sale: 389.99, usual: 639.99, off: 39, verdict: "inflated", why: "The $639.99 list is puffed up: this drive averaged about $213 over the last few years. The '39% off' is mostly list-price inflation.", src: "niche", link: "https://www.amazon.com/s?k=samsung+990+pro+2tb" },
  { id: "mk-crossbody", name: "Michael Kors East West Chain Crossbody Bag", cat: "Fashion", store: "Walmart", sale: 65, usual: 278, off: 77, verdict: "strong", why: "77% off list — the deepest cut on this page.", src: "yahoo", link: "https://www.walmart.com/search?q=michael+kors+east+west+chain+crossbody" },
  { id: "crockpot-7qt", name: "Crock-Pot 7-Quart Manual Slow Cooker", cat: "Kitchen", store: "Walmart", sale: 35, usual: 80, off: 56, verdict: "strong", why: "56% off a $80 slow cooker.", src: "yahoo", link: "https://www.walmart.com/search?q=crock-pot+7+quart+slow+cooker" },
  { id: "lego-pikachu", name: "LEGO Pokémon Pikachu and Poké Ball", cat: "Toys", store: "Walmart", sale: 159.95, usual: 199.99, off: 20, verdict: "strong", why: "20% off the new LEGO Pokémon set.", src: "comicW", link: "https://www.walmart.com/search?q=lego+pokemon+pikachu+pokeball" },
  { id: "vtech-walker", name: "VTech Sit-to-Stand Learning Walker", cat: "Toys", store: "Amazon", sale: 35.99, usual: 47.99, off: 25, verdict: "strong", why: "Lowest price of 2026 on this toy.", src: "buzz", link: "https://www.amazon.com/s?k=vtech+sit-to-stand+learning+walker" },
];

export const CATEGORIES = ["All", "Tech", "Audio", "TV", "Home", "Kitchen", "Gaming", "Fashion", "Toys"];
export const STORES = ["All", "Amazon", "Walmart", "Best Buy", "Kohl's"];

export const VERDICT_LABEL = {
  "new-low": "NEW LOW",
  "strong": "STRONG DEAL",
  "routine": "ROUTINE",
  "inflated": "INFLATED LIST",
};

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Deals of the same product at more than one store, for the compare view.
export function compareGroups() {
  const byName = new Map();
  for (const d of DEALS) {
    if (!byName.has(d.name)) byName.set(d.name, []);
    byName.get(d.name).push(d);
  }
  return [...byName.values()].filter((g) => g.length > 1).sort((a, b) => a[0].name.localeCompare(b[0].name));
}
