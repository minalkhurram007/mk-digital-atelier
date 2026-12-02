/* EDIT HERE: portfolio projects. Copy a block to add a new project.
   category: "writing" | "video" | "web"
   status:   "Sample slot" | "Concept project" | "Client work" (use only if true)
   image: preview path, video: .mp4 path, link: PDF or live URL. Leave "" if none.
   Watermark your images and videos before adding them (see brand-for-approval). */
window.MK_PROJECTS = [
 ["article","writing","Article or blog post"],
 ["website-copy","writing","Website copy"],
 ["editing-seo","writing","Editing and SEO sample"],
 ["ugc-ad","video","UGC-style advertisement"],
 ["product-promo","video","Product promotional video"],
 ["cinematic-ad","video","Cinematic advertisement concept"],
 ["business-site","web","Business website"],
 ["portfolio-site","web","Portfolio website"],
 ["landing-page","web","Landing page"]
].map(([id,category,title]) => ({ id, category, title, status:"Sample slot",
  description:"Add a short description: the brief, your approach and what you made.",
  tools:"Add the tools you used", image:"", video:"", link:"" }));
