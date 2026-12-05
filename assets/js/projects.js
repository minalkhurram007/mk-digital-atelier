/* EDIT HERE: portfolio projects. Copy a block to add a new project.
   category: "writing" | "video" | "web"
   status:   "Sample slot" | "Concept project" | "Client work" (use only if true)
   image: preview path, video: .mp4 path, link: PDF or live URL. Leave "" if none.
   Watermark your images and videos before adding them (see brand-for-approval). */
window.MK_PROJECTS = [
  {
    id: "mk-digital-atelier-site",
    category: "web",
    title: "MK Digital Atelier Website",
    status: "Concept project",
    description: "Multi-page portfolio website showcasing content writing, AI UGC ads, and AI-assisted web design across home, portfolio, and process sections.",
    tools: "Claude, Google Stitch, Cloudflare",
    image: "assets/img/1.jpg",
    video: "",
    link: "https://mk-digital-atelier.mnlkhrrm.workers.dev"
  },
  {
    id: "ugc-ad",
    category: "video",
    title: "AI Video Advertisement Sample",
    status: "Concept project",
    description: "Short-form AI-assisted video advertisement created for social media promotion.",
    tools: "Google Flow, CapCut, Canva",
    image: "",
    video: "assets/img/new ad.mp4",
    link: ""
  },
  ...[
    ["article", "writing", "Article or blog post"],
    ["website-copy", "writing", "Website copy"],
    ["editing-seo", "writing", "Editing and SEO sample"],
    {
    id: "product-promo",
    category: "video",
    title: "Product Promotional Video",
    status: "Concept project",
    description: "Short promotional video designed to highlight product features and brand aesthetic.",
    tools: "Google Flow, CapCut, Canva",
    image: "",
    video: "assets/img/promo-ad.mp4",
    link: ""
  },,
    ["cinematic-ad", "video", "Cinematic advertisement concept"],
    ["business-site", "web", "Business website"],
    ["landing-page", "web", "Landing page"]
  ].map(([id, category, title]) => ({
    id,
    category,
    title,
    status: "Sample slot",
    description: "Add a short description: the brief, your approach and what you made.",
    tools: "Add the tools you used",
    image: "",
    video: "",
    link: ""
  }))
];
