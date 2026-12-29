// Everything else about you is in src/content/pages.
export const site = {
  name: "Chiklit Gohil",
  title: "Chiklit Gohil",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  // Hidden until src/content/posts has a published tweet or video.
  { label: "Posts", href: "/posts" },
  // A link to another site gets an arrow in the menu.
  { label: "Resources", href: "https://chiklit-knowledge-base.vercel.app/" },
];
