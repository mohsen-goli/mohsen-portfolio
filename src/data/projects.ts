import neginbox from "../assets/projects/neginbox.jpg";
import novaadmin from "../assets/projects/novaadmin.jpg";
import novatech from "../assets/projects/novatech.jpg";
import todoReact from "../assets/projects/todo-react.jpg";
import weather from "../assets/projects/weather.jpg";
import rosaStoreV2 from "../assets/projects/rosa-store.jpg";
import rosaAdminV2 from "../assets/projects/rosa-admin.jpg";
import theArchive from "../assets/projects/the-archive.png";

export type ProjectCategory = "react" | "js" | "css";

export interface Project {
  id: string;
  title: string;
  description: {
    fa: string;
    en: string;
  };
  image: string;
  tech: string[];
  demo: string;
  github: string;
  adminImage?: string;
  adminDemo?: string;
  adminGithub?: string;
  category: ProjectCategory;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "maison",
    title: "MAISON — Luxury Menswear",
    description: {
      fa: "تجربه فروشگاه آنلاین پوشاک مردانه با ویترین تعاملی، انتخاب محصولات و رنگ‌بندی، و جلوه‌های بصری سه‌بعدی.",
      en: "A luxury menswear e-commerce experience featuring an interactive virtual showroom, product browsing, color variants, and immersive 3D visuals.",
    },
    image: "https://raw.githubusercontent.com/mohsen-goli/maison/main/src/assets/images/showroom_architectural_interior_1796894735362.jpg",
    tech: ["React", "TypeScript", "Vite", "Three.js", "GSAP", "Zustand"],
    demo: "https://maison-five-zeta.vercel.app/",
    github: "https://github.com/mohsen-goli/maison",
    category: "react",
    featured: true,
  },
  {
    id: "rosa-store-v2",
    title: "ROSA Beauty Store V2",
    description: {
      fa: "فروشگاه آنلاین محصولات زیبایی با React، TypeScript و Supabase؛ شامل جست‌وجو و فیلتر محصولات، سبد خرید، علاقه‌مندی‌ها، حساب کاربری و فرایند ثبت سفارش.",
      en: "A modern beauty e-commerce experience built with React, TypeScript, and Supabase, featuring product discovery, cart, wishlist, customer accounts, and an order flow.",
    },
    image: rosaStoreV2,
    adminImage: rosaAdminV2,
    tech: ["React", "TypeScript", "Supabase", "Tailwind CSS", "Framer Motion"],
    demo: "https://rosa-store-v2.vercel.app/",
    github: "https://github.com/mohsen-goli/rosa-store-v2",
    adminDemo: "https://rosa-admin.vercel.app/",
    adminGithub: "https://github.com/mohsen-goli/rosa-admin",
    category: "react",
    featured: true,
  },
  {
    id: "the-archive",
    title: "THE ARCHIVE",
    description: {
      fa: "کتابخانه دیجیتال تعاملی با قفسه سه‌بعدی، طراحی اختصاصی جلد کتاب‌ها و تجربه‌ای پویا و واکنش‌گرا.",
      en: "An interactive digital library featuring a 3D bookshelf, custom book artwork, animated book details, and responsive navigation.",
    },
    image: theArchive,
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "CSS 3D"],
    demo: "https://the-archive-iota.vercel.app/",
    github: "https://github.com/mohsen-goli/the-archive",
    category: "react",
    featured: true,
  },  {
    id: "neginbox",
    title: "NeginBox",
    description: {
      fa: "وب‌سایت معرفی و سفارش تخت‌باکس با طراحی فارسی و راست‌چین و راه‌های ارتباطی مستقیم.",
      en: "A Persian RTL landing page for an under-bed storage business, with direct customer contact options.",
    },
    image: neginbox,
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://neginbox.shop/",
    github: "https://github.com/mohsen-goli/neginbox-landing",
    category: "css",
    featured: true,
  },
  {
    id: "novaadmin",
    title: "NovaAdmin Dashboard",
    description: {
      fa: "داشبورد مدیریتی با نمایش آمار، جدول سفارش‌ها، فیلتر و مرتب‌سازی اطلاعات.",
      en: "An admin dashboard featuring analytics, order tables, filtering, and sorting.",
    },
    image: novaadmin,
    tech: ["JavaScript", "Chart.js", "CSS"],
    demo: "https://nova-admin-dashboard-two.vercel.app/",
    github: "https://github.com/mohsen-goli/Dashboard-project",
    category: "js",
    featured: true,
  },
  {
    id: "novatech",
    title: "NovaTech E-commerce",
    description: {
      fa: "فروشگاه اینترنتی لوازم دیجیتال با جست‌وجوی محصولات، سبد خرید و فرایند تسویه‌حساب.",
      en: "A digital accessories store with product search, a shopping cart, and checkout flow.",
    },
    image: novatech,
    tech: ["JavaScript", "CSS", "LocalStorage"],
    demo: "https://e-commerce-project-theta-kohl.vercel.app/",
    github: "https://github.com/mohsen-goli/E-commerce-project",
    category: "js",
    featured: true,
  },
  {
    id: "todo-react",
    title: "Todo Pro Max",
    description: {
      fa: "اپلیکیشن مدیریت کارها با React برای تمرین ساخت کامپوننت‌ها و مدیریت وضعیت.",
      en: "A React task management app for practicing components and state management.",
    },
    image: todoReact,
    tech: ["React", "JavaScript", "CSS"],
    demo: "https://todo-react-app-wheat-theta.vercel.app/",
    github: "https://github.com/mohsen-goli/todo-react-app",
    category: "react",
  },
  {
    id: "weather",
    title: "Weather App",
    description: {
      fa: "اپلیکیشن آب‌وهوا با جست‌وجوی شهر و دریافت پیش‌بینی از API هواشناسی.",
      en: "A weather app with city search and forecast data from a weather API.",
    },
    image: weather,
    tech: ["JavaScript", "REST API", "CSS"],
    demo: "https://weather-app-chi-woad-77.vercel.app/",
    github: "https://github.com/mohsen-goli/weather-app",
    category: "js",
  },
];
