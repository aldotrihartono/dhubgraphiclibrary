/* ------------------------------------------------------------------
   Project library — edit this file to add, remove or reorder work.

   Each project:
     slug     unique id, also the folder name in assets/projects/<slug>/
     title    project name shown on cards and the project page
     client   who it was for
     year     year delivered
     scope    list of disciplines (shown on card hover + project page)
     summary  one short paragraph for the project page
     credits  "Label: Name" lines shown beside the summary
     cover     card image (4:5 portrait works best)
     coverWide optional landscape card image, used when the grid makes the card wide
     blocks   the visual story, top to bottom:
                { t: "full",  src: "01.jpg" }                  one wide image
                { t: "pair",  src: ["02.jpg", "03.jpg"] }      two side by side
                { t: "trio",  src: ["05.jpg", "06.jpg", "07.jpg"] }
                { t: "text",  cols: ["short note", "short note"] }
                { t: "video", src: "film.mp4", poster: "01.jpg" }
   Image paths in blocks are relative to assets/projects/<slug>/
------------------------------------------------------------------- */

window.SITE = {
  name: "Graphic Project Library",
  // Statement shown between the showreel and the work grid
  statement: "Big brand moments, small everyday materials, every piece gets elevated the same way.",
  email: "graphic@dhub.example",
  // Landing-page showreel: replace this file with your own film (MP4, H.264, muted, ideally under 10 MB).
  reelVideo: "assets/reel/showreel-web.mp4",   // compressed web version (original kept as showreel.mp4)
  reelPoster: "assets/reel/showreel-poster.jpg",   // still frame shown while the film loads
  social: [
    { label: "Instagram", href: "#" },
    { label: "Behance", href: "#" },
    { label: "LinkedIn", href: "#" }
  ]
};

const story = (notes) => [
  { t: "full", src: "01.jpg" },
  { t: "text", cols: notes },
  { t: "pair", src: ["02.jpg", "03.jpg"] },
  { t: "full", src: "04.jpg" },
  { t: "trio", src: ["05.jpg", "06.jpg", "07.jpg"] },
  { t: "full", src: "08.jpg" }
];

window.PROJECTS = [
  {
    slug: "saltwater",
    title: "Saltwater Supper Club",
    client: "Saltwater Hospitality",
    year: 2026,
    scope: ["Brand identity", "Menu design", "Signage"],
    summary: "A seafood supper club moving from pop-up to permanent home needed an identity that felt as relaxed as the room. We built a wide, sturdy wordmark and a tide-line pattern that runs from menus to napkins to the front door.",
    credits: ["Creative lead: Name Surname", "Designer: Name Surname", "Photography: Name Surname"],
    cover: "cover.jpg",
    coverWide: "04.jpg",
    blocks: story([
      "The tide-line pattern scales from a coaster to a six-metre window graphic without redrawing.",
      "Navy and sand keep the room calm; mustard is held back for prices and calls to action."
    ])
  },
  {
    slug: "morning-batch",
    title: "Morning Batch",
    client: "Morning Batch Bakery",
    year: 2025,
    scope: ["Packaging", "Illustration"],
    summary: "Bread bags, pastry boxes and coffee cups for a neighbourhood bakery opening its third shop. Rising-dough shapes give every pack a different face while the system stays easy to reprint.",
    credits: ["Creative lead: Name Surname", "Illustrator: Name Surname"],
    cover: "cover.jpg",
    coverWide: "04.jpg",
    blocks: story([
      "Each loaf gets its own shape, so staff can tell bags apart at a glance during the rush.",
      "Two-colour printing keeps unit costs low on kraft stock."
    ])
  },
  {
    slug: "greenline",
    title: "Greenline Market",
    client: "Greenline",
    year: 2025,
    scope: ["Campaign", "Out of home", "Social"],
    summary: "A launch campaign for a grocery delivery service built on condensed type and bold stripes that read at bus-stop distance and still work at phone size.",
    credits: ["Creative lead: Name Surname", "Copywriter: Name Surname", "Motion: Name Surname"],
    cover: "cover.jpg",
    coverWide: "04.jpg",
    blocks: story([
      "Stripes double as a progress bar in the social cut-downs.",
      "One headline per poster. Nothing smaller than you can read from the kerb."
    ])
  },
  {
    slug: "field-notes",
    title: "Field Notes Festival",
    client: "Field Notes Collective",
    year: 2024,
    scope: ["Event identity", "Poster series", "Wayfinding"],
    summary: "A weekend festival of talks and workshops spread over six venues. Arch shapes borrowed from the host buildings became the poster series, the stage backdrops and the signs between venues.",
    credits: ["Creative lead: Name Surname", "Designer: Name Surname"],
    cover: "cover.jpg",
    coverWide: "04.jpg",
    blocks: story([
      "Every venue got its own arch, so attendees could match a poster to a door.",
      "Pink and indigo survived the overcast weekend better than the original pastel tests."
    ])
  },
  {
    slug: "koji-house",
    title: "Kōji House",
    client: "Kōji House",
    year: 2024,
    scope: ["Brand identity", "Packaging"],
    summary: "Identity and jar labels for a fermentation kitchen. A quarter-circle grid stands in for the slow growth of kōji and lets every product line carry its own pattern.",
    credits: ["Creative lead: Name Surname", "Designer: Name Surname"],
    cover: "cover.jpg",
    coverWide: "04.jpg",
    blocks: story([
      "Red is used only for the house mark and the batch number.",
      "Patterns are generated from the same grid, so new flavours slot in without a redesign."
    ])
  },
  {
    slug: "northbound",
    title: "Northbound Coffee",
    client: "Northbound",
    year: 2023,
    scope: ["Rebrand", "Merchandise"],
    summary: "A rebrand for a commuter coffee chain, from cup sleeves and loyalty cards to a merch range that regulars actually wear.",
    credits: ["Creative lead: Name Surname", "Designer: Name Surname"],
    cover: "cover.jpg",
    coverWide: "04.jpg",
    blocks: story([
      "Waves on the cup sleeve line up when cups are stacked on the counter.",
      "The merch range sold out in the first month at two locations."
    ])
  },
  {
    slug: "courier-kit",
    title: "Courier Kit",
    client: "DHub Operations",
    year: 2023,
    scope: ["Wayfinding", "Uniform", "Print"],
    summary: "Bags, jackets and hub signage for the delivery fleet. High-visibility blue and amber keep riders visible at night and make pickup points easy to find.",
    credits: ["Creative lead: Name Surname", "Designer: Name Surname", "Production: Name Surname"],
    cover: "cover.jpg",
    coverWide: "04.jpg",
    blocks: story([
      "Signage was tested at night with riders before final colours were locked.",
      "One stripe system across bag, jacket and door decal."
    ])
  },
  {
    slug: "late-shift",
    title: "Late Shift",
    client: "DHub Marketing",
    year: 2022,
    scope: ["Campaign", "Motion", "Social"],
    summary: "An after-hours campaign for late-night delivery. Neon-on-violet stills and short loops for social, timed to go live after 10pm.",
    credits: ["Creative lead: Name Surname", "Motion: Name Surname"],
    cover: "cover.jpg",
    coverWide: "04.jpg",
    blocks: story([
      "Posts were scheduled for after 10pm, when the audience was actually ordering.",
      "Loops are under six seconds so they play fully before the scroll."
    ])
  }
];

window.projectAsset = (p, file) => `assets/projects/${p.slug}/${file}`;
