export type Lang = "en" | "fa";

export interface SkillItem {
  name: string;
  icon: string;
}

export interface SkillCategory {
  label: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyNote?: string;
  period: string;
  description: string;
  tags?: string[];
  highlight?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
}

export interface CompetencyGroup {
  label: string;
  items: string[];
}

export interface InfoLine {
  label: string;
  value: string;
}

export interface Project {
  name: string;
  link: string;
  linkName: string;
  description: string;
  language: SkillItem[];
}

export interface SiteContent {
  meta: { title: string; description: string };
  nav: {
    home: string;
    about: string;
    skills: string;
    experience: string;
    education: string;
    contact: string;
    resume: string;
  };
  hero: {
    eyebrow: string;
    greeting: string;
    name: string;
    roles: string[];
    tagline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollHint: string;
    situation: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    info: InfoLine[];
  };
  skills: {
    eyebrow: string;
    heading: string;
    subheading: string;
    categories: SkillCategory[];
  };
  projects: {
    name: string;
    subheading: string;
    items: Project[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: ExperienceItem[];
  };
  education: {
    eyebrow: string;
    heading: string;
    items: EducationItem[];
  };
  competencies: {
    heading: string;
    groups: CompetencyGroup[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    emailLabel: string;
    phoneLabel: string;
    githubLabel: string;
    formNote: string;
  };
  footer: {
    tagline: string;
    rights: string;
    backToTop: string;
  };
}

// Contact facts — kept identical across languages on purpose (real data, not copy).
export const CONTACT = {
  email: "tohidrostmai@gmail.com",
  phoneDisplay: "+98 921 687 6643",
  phoneHref: "tel:+989216876643",
  github: "TohidRostami",
  githubUrl: "https://github.com/TohidRostami",
};

const en: SiteContent = {
  meta: {
    title: "Tohid Rostami — Frontend Developer",
    description:
      "Frontend developer building modern web apps with React, Next.js, Vue and Nuxt — with backend experience in Python & Django.",
  },
  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    experience: "Experience",
    education: "Education",
    contact: "Contact",
    resume: "Résumé",
  },
  hero: {
    eyebrow: "~/whoami $",
    greeting: "Hi, I'm",
    name: "Tohid Rostami",
    roles: [
      "Frontend Developer",
      "Aspiring Backend Developer",
      "Aspiring Project Manager",
    ],
    tagline:
      "I build fast, responsive interfaces with React, Next.js, Vue.js & Nuxt.js. Open to presence and remote work.",
    ctaPrimary: "See What I've Built",
    ctaSecondary: "Say Hello",
    scrollHint: "scroll",
    situation: "available",
  },
  about: {
    eyebrow: "~/about $ cat summary.md",
    heading: "About Me",
    paragraphs: [
      "I'm a detail-oriented frontend developer with hands-on experience shipping modern web apps in React, Next.js, Vue.js, and Nuxt.js — with a solid experience in backend layer in Python and Django to match.",
      "Along the way I've picked up a habit for automated testing with Cypress and Jest, and workflow automation with Selenium — I'd rather catch a bug in CI than hear about it from a client.",
      "My next chapter: growing from developer into project manager, pairing the technical depth I already have with the leadership and communication skills to run the whole show.",
    ],
    info: [
      { label: "name", value: "Tohid Rostami" },
      { label: "role", value: "Frontend (Mid) · Backend (Jr)" },
      { label: "based_in", value: "Iran" },
      {
        label: "stack",
        value: "React · Next.js · Vue · Nuxt · Django · Node.js",
      },
      { label: "status", value: "Open to new opportunities" },
    ],
  },
  skills: {
    eyebrow: "~/skills $ ls -la",
    heading: "Skills",
    subheading:
      "The tools I reach for most, grouped by where they live in the stack.",
    categories: [
      {
        label: "Frontend",
        items: [
          { name: "React", icon: "react" },
          { name: "Next.js", icon: "nextjs" },
          { name: "Vue.js", icon: "vue" },
          { name: "Nuxt.js", icon: "nuxt" },
        ],
      },
      {
        label: "Backend",
        items: [
          { name: "Python", icon: "python" },
          { name: "Django", icon: "django" },
          { name: "Node.js", icon: "nodejs" },
        ],
      },
      {
        label: "Languages",
        items: [
          { name: "TypeScript", icon: "typescript" },
          { name: "JavaScript", icon: "javascript" },
          { name: "HTML", icon: "html5" },
          { name: "CSS", icon: "css3" },
        ],
      },
      {
        label: "Testing",
        items: [
          { name: "Cypress", icon: "cypress" },
          { name: "Jest", icon: "jest" },
        ],
      },
      {
        label: "Automation",
        items: [{ name: "Selenium", icon: "selenium" }],
      },
      {
        label: "Other Tools",
        items: [
          { name: "MySQL", icon: "mysql" },
          { name: "Java", icon: "java" },
          { name: "Tailwind CSS", icon: "tailwind" },
          { name: "Bootstrap", icon: "bootstrap" },
        ],
      },
    ],
  },
  projects: {
    name: "My projects",
    subheading: "My personal projects to showcase my skills.",
    items: [
      {
        name: "Golgoon beauty shop",
        link: "https://golgoonbeautyshop.vercel.app/",
        linkName: "Visit Golgoon beauty shop website!",
        description:
          "Golgoon is a cosmetics store website that meets all the needs of an online store. This website is written in the NextJs programming language as a Fullstack Framework.",
        language: [{ name: "Next.js", icon: "nextjs" }],
      },
      {
        name: "Vaziri suit shop",
        link: "https://vaziri.vercel.app/",
        linkName: "Visit Vaziri suit shop website!",
        description:
          "Verizi is a clothing sales website that sells suits and provides everything an employer and customer need. It is written in the Nextjs programming language, which is used as a fullstack framework.",
        language: [{ name: "Next.js", icon: "nextjs" }],
      },
      {
        name: "Muscle build",
        link: "https://musclebuild.vercel.app/",
        linkName: "Visit Muscle build website!",
        description:
          "Muscle Build is a website in the sports sector that helps a trainer build their brand and run a professional business process, from registering students to providing a personalized program.",
        language: [{ name: "Next.js", icon: "nextjs" }],
      },
      {
        name: "Chronora watch shop",
        link: "https://chronorawatches.vercel.app/en",
        linkName: "Visit Chronora watch shop website!",
        description:
          "chronora is a watch sales website where you can think about your options with infinite time and attention, and ultimately make the best choice for your wrist and style. It is written in the Nextjs programming language, which is used as a fullstack framework.",
        language: [{ name: "Next.js", icon: "nextjs" }],
      },
      {
        name: "Kian auto shop",
        link: "https://kianautoshop.vercel.app/",
        linkName: "Visit Kian auto shop website!",
        description:
          "Kian Car Store is a website in the car sales sector that helps business owners attract customers from all over the country by placing their cars in the store, taking advantage of the features of an online store, and not being limited to their city.",
        language: [{ name: "Next.js", icon: "nextjs" }],
      },
    ],
  },
  experience: {
    eyebrow: "~/experience $ git log --oneline",
    heading: "Experience",
    subheading: "A running commit history of where I've worked.",
    items: [
      {
        id: "farazapp",
        role: "Frontend Developer",
        company: "Farazapp.com",
        period: "Dec 2025 – Jan 2026",
        description:
          "Owned all front-end work for this project end-to-end — from initial design through to launch.",
      },
      {
        id: "rokla",
        role: "Frontend Developer",
        company: "ROKLA.IR",
        period: "2025",
        description:
          "Built and maintained front-end web apps with Vue.js and Nuxt.js, focused on responsive, high-performance UI. Owned API integration and all front-end technical work, automated workflows with Selenium, and wrote end-to-end tests with Cypress.",
        tags: ["Vue.js", "Nuxt.js", "Cypress", "Selenium"],
      },
      {
        id: "confidential",
        role: "Frontend Intern",
        company: "Confidential Company",
        companyNote: "name withheld per company policy",
        period: "2024",
        description:
          "Completed an internal project to sharpen my JavaScript, HTML, CSS, and React skills, then contributed to a banking-related front-end project — picking up Cypress and Jest testing after the first three months.",
        tags: ["JavaScript", "React", "Cypress", "Jest"],
      },
      {
        id: "taha",
        role: "Project Manager",
        company: "Taha Company",
        period: "2023",
        description:
          "Formed and coordinated the programming team, kept the project on schedule, and handled task assignment and communication between the team and the employer.",
        highlight: "Where the PM path began",
      },
    ],
  },
  education: {
    eyebrow: "~/education $ cat degrees.txt",
    heading: "Education",
    items: [
      {
        degree: "Associate's Degree in Accounting",
        institution: "BIHE University",
      },
      {
        degree: "Associate's Degree in Computer Science",
        institution: "BIHE University",
      },
    ],
  },
  competencies: {
    heading: "Key Competencies",
    groups: [
      {
        label: "Cognitive & Analytical",
        items: [
          "Problem-solving mindset",
          "Attention to detail",
          "Troubleshooting skills",
        ],
      },
      {
        label: "Professional & Soft Skills",
        items: [
          "Teamwork",
          "Time management",
          "Adaptable",
          "Reliable",
          "Proactive",
          "Empathetic",
          "Flexible with new challenges",
          "Curious & eager to learn",
        ],
      },
    ],
  },
  contact: {
    eyebrow: "~/contact $ ./send_message.sh",
    heading: "Let's Work Together",
    subheading:
      "Have a project in mind, or just want to talk shop? My inbox is open.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    githubLabel: "GitHub",
    formNote: "Prefer email or a phone call — pick whichever's easiest.",
  },
  footer: {
    tagline: "Designed & built with Next.js.",
    rights: `© ${new Date().getFullYear()} Tohid Rostami. All rights reserved.`,
    backToTop: "Back to top",
  },
};

const fa: SiteContent = {
  meta: {
    title: "توحید رستمی — توسعه‌دهنده فرانت‌اند",
    description:
      "توسعه‌دهنده فرانت‌اند با تجربه ساخت اپلیکیشن‌های وب مدرن با React، Next.js، Vue و Nuxt، و تجربه بک‌اند با Python و Django.",
  },
  nav: {
    home: "خانه",
    about: "درباره من",
    skills: "مهارت‌ها",
    experience: "تجربه",
    education: "تحصیلات",
    contact: "تماس",
    resume: "رزومه",
  },
  hero: {
    eyebrow: "~/whoami $",
    greeting: "سلام، من",
    name: "توحید رستمی",
    roles: [
      "توسعه‌دهنده فرانت‌اند",
      "علاقه‌مند به بک‌اند",
      "علاقه‌مند به مدیریت پروژه",
    ],
    tagline:
      "رابط‌های کاربری سریع و ریسپانسیو با React ،Next.js، Vue.js و Nuxt.js. مستقر در ایران، آماده همکاری حضوری و دورکاری.",
    ctaPrimary: "کارهامو ببین",
    ctaSecondary: "بگو سلام!",
    scrollHint: "اسکرول کن",
    situation: "در دسترس",
  },
  about: {
    eyebrow: "~/about $ cat summary.md",
    heading: "درباره من",
    paragraphs: [
      "توسعه‌دهنده فرانت‌اندی هستم با دقت بالا و تجربه عملی در ساخت اپلیکیشن‌های وب مدرن با React، Next.js، Vue.js و Nuxt.js؛ همراه با تجربه ی قابل‌اتکا در لایه بک‌اند  با Python و Django.",
      "در این مسیر، عادت به تست خودکار با Cypress و Jest، و اتوماسیون فرآیندها با Selenium رو هم پیدا کردم؛ چون ترجیح می‌دم باگ رو تو CI پیدا کنم تا از زبون مشتری بشنومش.",
      "فصل بعدی مسیرم: رشد از یک توسعه‌دهنده به یک مدیر پروژه؛ با ترکیب عمق فنی که الان دارم با مهارت‌های رهبری و ارتباطی لازم برای هدایت کل کار.",
    ],
    info: [
      { label: "name", value: "توحید رستمی" },
      { label: "role", value: "فرانت‌اند (میانی) · بک‌اند (جونیور)" },
      { label: "based_in", value: "ایران" },
      { label: "stack", value: "React · Next.js · Vue · Nuxt · Django" },
      { label: "status", value: "آماده همکاری در پروژه‌های جدید" },
    ],
  },
  skills: {
    eyebrow: "~/skills $ ls -la",
    heading: "مهارت‌ها",
    subheading:
      "ابزارهایی که بیشتر از همه سراغشون می‌رم، دسته‌بندی‌شده بر اساس جایگاهشون در استک.",
    categories: [
      {
        label: "فرانت‌اند",
        items: [
          { name: "React", icon: "react" },
          { name: "Next.js", icon: "nextjs" },
          { name: "Vue.js", icon: "vue" },
          { name: "Nuxt.js", icon: "nuxt" },
        ],
      },
      {
        label: "بک‌اند",
        items: [
          { name: "Python", icon: "python" },
          { name: "Django", icon: "django" },
        ],
      },
      {
        label: "زبان‌های برنامه‌نویسی",
        items: [
          { name: "TypeScript", icon: "typescript" },
          { name: "JavaScript", icon: "javascript" },
          { name: "HTML", icon: "html5" },
          { name: "CSS", icon: "css3" },
        ],
      },
      {
        label: "تست",
        items: [
          { name: "Cypress", icon: "cypress" },
          { name: "Jest", icon: "jest" },
        ],
      },
      {
        label: "اتوماسیون",
        items: [{ name: "Selenium", icon: "selenium" }],
      },
      {
        label: "ابزارهای دیگر",
        items: [
          { name: "MySQL", icon: "mysql" },
          { name: "Java", icon: "java" },
          { name: "Tailwind CSS", icon: "tailwind" },
          { name: "Bootstrap", icon: "bootstrap" },
        ],
      },
    ],
  },
  projects: {
    name: "پروژه های من",
    subheading: "پروژه های شخصی برای نمایش مهارت‌های من.",
    items: [
      {
        name: "فروشگاه آرایشی گلگون",
        link: "https://golgoonbeautyshop.vercel.app/",
        linkName: "از فروشگاه آرایشی گاگون دیدن کنید!",
        description:
          "گلگون یک وب سایت فروشگاهی لوازم آرایشی است که تمامی نیازهای یک فروشگاه آنلاین را برطرف میکند. این وب سایت با زبان برنامه نویسی NextJs به عنوان یک Fullstack Framework نوشته شده است.",
        language: [{ name: "Next.js", icon: "nextjs" }],
      },
      {
        name: "فروشگاه پوشاک وزیری",
        link: "https://vaziri.vercel.app/",
        linkName: "از فروشگاه پوشاک وزیری دیدن کنید!",
        description:
          "وریزی یک وب سایت فروش پوشاک هست که در زمینه فروش کت و شلوار فعالیت میکنه که هر آن چیزی که یک کارفرما و مشتری بهش احتیاج داره در اختیارشون قرار میده. با زبان برنامه نویسی Nextjs نوشته شده که به عنوان یک Fullstack framework  ازش استفاده شده.",
        language: [{ name: "Next.js", icon: "nextjs" }],
      },
      {
        name: "ماسل بیلد",
        link: "https://musclebuild.vercel.app/",
        linkName: "از ماسل بیلد دیدن کنید!",
        description:
          "ماسل بیلد یک وب سایت در حوضه ورزشی است که به یک مربی کمک میکند برند خودش را بوجود بیاورد و یک روند کاری حرفه‌ای را پیش بگیرد. از ثبت نام شاگردان تا ارایه برنامه شخصی.",
        language: [{ name: "Next.js", icon: "nextjs" }],
      },
      {
        name: "فروشگاه ساعت کرونورا",
        link: "https://chronorawatches.vercel.app/fa",
        linkName: "ار فروشگاه ساعت کرونورا دیدن کنید!",
        description:
          "کرونورا یک وب سایت فروش ساعت هست که شما با ریزبینی و زمان ناحدود میتونید روی گزینه‌های مد نظرتون تفکر کنید و در انتها بهترین انتخاب رو برای مچ دست و استایلتون داشته باشید. با زبان برنامه نویسی Nextjs نوشته شده که به عنوان یک Fullstack framework  ازش استفاده شده.",
        language: [{ name: "Next.js", icon: "nextjs" }],
      },
      {
        name: "فروشگاه خودرو کیان",
        link: "https://kianautoshop.vercel.app/",
        linkName: "از فروشگاه خودرو کیان دیدن کنید!",
        description:
          "فروشگاه خودرو کیان یک وب سایت در حوضه فروش خودرو هست که به صاحبان کسب و کار این کمک را میکند تا با قرار دادن خودروهای موجود در فروشگاه از سرار کشور مشتری جذب کنند و از امکانات یک فروشگاه آنلاین بهره ببرند و محدود به شهر خود نباشند.",
        language: [{ name: "Next.js", icon: "nextjs" }],
      },
    ],
  },
  experience: {
    eyebrow: "~/experience $ git log --oneline",
    heading: "تجربه کاری",
    subheading: "تاریخچه‌ای از جاهایی که کار کردم، مثل یک لاگ گیت.",
    items: [
      {
        id: "farazapp",
        role: "توسعه‌دهنده فرانت‌اند",
        company: "Farazapp.com",
        period: "دسامبر 2025 – ژانویه 2026",
        description:
          "مسئولیت کامل بخش فرانت‌اند این پروژه رو از طراحی اولیه تا لانچ نهایی بر عهده داشتم.",
      },
      {
        id: "rokla",
        role: "توسعه‌دهنده فرانت‌اند",
        company: "ROKLA.IR",
        period: "2025",
        description:
          "توسعه و نگهداری اپلیکیشن‌های وب با Vue.js و Nuxt.js، با تمرکز روی رابط کاربری ریسپانسیو و پرفورمنس بالا. مسئول اتصال API و تمام جنبه‌های فنی فرانت‌اند بودم، فرآیندها رو با Selenium خودکار کردم و تست‌های سرتاسری (E2E) رو با Cypress نوشتم.",
        tags: ["Vue.js", "Nuxt.js", "Cypress", "Selenium"],
      },
      {
        id: "confidential",
        role: "کارآموز فرانت‌اند",
        company: "شرکت محرمانه",
        companyNote: "نام شرکت طبق سیاست داخلی محرمانه است",
        period: "2024",
        description:
          "یک پروژه داخلی رو برای تقویت مهارت‌هام در JavaScript، HTML، CSS و React انجام دادم، سپس در یک پروژه فرانت‌اند مرتبط با حوزه بانکی مشارکت کردم و بعد از سه ماه اول، تست‌نویسی با Cypress و Jest رو هم شروع کردم.",
        tags: ["JavaScript", "React", "Cypress", "Jest"],
      },
      {
        id: "taha",
        role: "مدیر پروژه",
        company: "Taha Company",
        period: "2023",
        description:
          "تیم برنامه‌نویسی رو تشکیل و هماهنگ کردم، پروژه رو طبق زمان‌بندی پیش بردم و مسئول تخصیص وظایف و ارتباط بین تیم و کارفرما بودم.",
        highlight: "جایی که مسیر مدیریت پروژه شروع شد",
      },
    ],
  },
  education: {
    eyebrow: "~/education $ cat degrees.txt",
    heading: "تحصیلات",
    items: [
      { degree: "کاردانی حسابداری", institution: "دانشگاه BIHE" },
      { degree: "کاردانی مهندسی کامپیوتر", institution: "دانشگاه BIHE" },
    ],
  },
  competencies: {
    heading: "توانمندی‌های کلیدی",
    groups: [
      {
        label: "ذهنی و تحلیلی",
        items: ["ذهنیت حل مسئله", "دقت و توجه به جزئیات", "مهارت عیب‌یابی"],
      },
      {
        label: "مهارت‌های حرفه‌ای و نرم",
        items: [
          "کار تیمی",
          "مدیریت زمان",
          "انطباق‌پذیر",
          "قابل‌اعتماد",
          "پرانرژی و فعال",
          "همدل",
          "انعطاف‌پذیر در چالش‌های جدید",
          "کنجکاو و مشتاق یادگیری",
        ],
      },
    ],
  },
  contact: {
    eyebrow: "~/contact $ ./send_message.sh",
    heading: "بیایید با هم کار کنیم",
    subheading: "پروژه‌ای تو ذهنته یا فقط می‌خوای گپ بزنیم؟ صندوق پیامم بازه.",
    emailLabel: "ایمیل",
    phoneLabel: "تلفن",
    githubLabel: "گیت‌هاب",
    formNote: "ایمیل یا تماس تلفنی، هرکدوم راحت‌تره.",
  },
  footer: {
    tagline: "طراحی و ساخته‌شده با Next.js.",
    rights: `© ${new Date().getFullYear()} توحید رستمی. تمام حقوق محفوظ است.`,
    backToTop: "برگشت به بالا",
  },
};

export const content: Record<Lang, SiteContent> = { en, fa };
