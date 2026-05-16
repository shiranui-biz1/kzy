export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Works", href: "#works" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
] as const;

export const SKILLS = [
  { name: "TypeScript", level: 90, category: "Language" },
  { name: "React", level: 88, category: "Frontend" },
  { name: "Next.js", level: 85, category: "Frontend" },
  { name: "Node.js", level: 80, category: "Backend" },
  { name: "Three.js", level: 70, category: "Creative" },
  { name: "Figma", level: 75, category: "Design" },
  { name: "Python", level: 72, category: "Language" },
  { name: "Docker", level: 68, category: "DevOps" },
] as const;

export const PROJECTS = [
  {
    id: "project-1",
    title: "E-Commerce Platform",
    description:
      "モダンなECサイト。Next.js + Stripe決済統合。高速なページ遷移とSEO最適化を実現。",
    tags: ["Next.js", "Stripe", "Tailwind CSS"],
    image: "/images/project-placeholder.svg",
    link: "#",
    github: "#",
  },
  {
    id: "project-2",
    title: "Real-time Chat App",
    description:
      "WebSocketベースのリアルタイムチャット。E2E暗号化とファイル共有機能付き。",
    tags: ["React", "Socket.io", "Node.js"],
    image: "/images/project-placeholder.svg",
    link: "#",
    github: "#",
  },
  {
    id: "project-3",
    title: "AI Dashboard",
    description:
      "機械学習モデルの可視化ダッシュボード。リアルタイムデータ処理とインタラクティブなチャート。",
    tags: ["Python", "D3.js", "FastAPI"],
    image: "/images/project-placeholder.svg",
    link: "#",
    github: "#",
  },
  {
    id: "project-4",
    title: "3D Portfolio",
    description:
      "Three.jsを使った没入型ポートフォリオサイト。パーティクルアニメーションとシェーダー。",
    tags: ["Three.js", "GLSL", "React"],
    image: "/images/project-placeholder.svg",
    link: "#",
    github: "#",
  },
] as const;

export const BLOG_POSTS = [
  {
    id: "blog-1",
    title: "Next.js App Routerの実践的活用法",
    excerpt:
      "App Routerのパフォーマンス最適化テクニックとServer Componentsの効果的な使い方を解説します。",
    date: "2024-12-15",
    tags: ["Next.js", "React", "Performance"],
  },
  {
    id: "blog-2",
    title: "Three.jsで作る没入型Web体験",
    excerpt:
      "WebGLとThree.jsを使って、ブラウザ上で実現する3Dインタラクティブ体験の作り方。",
    date: "2024-11-28",
    tags: ["Three.js", "WebGL", "Creative"],
  },
  {
    id: "blog-3",
    title: "TypeScriptの型パズルを楽しむ",
    excerpt:
      "高度な型システムを使った型レベルプログラミングの魅力と実用的なユーティリティ型の紹介。",
    date: "2024-11-10",
    tags: ["TypeScript", "Programming"],
  },
] as const;

export const SOCIAL_LINKS = [
  { name: "GitHub", url: "https://github.com", icon: "github" },
  { name: "Twitter", url: "https://twitter.com", icon: "twitter" },
  { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
] as const;
