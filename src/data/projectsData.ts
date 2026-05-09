export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  metrics: { label: string; value: string }[];
  techStack: { name: string; icon: string; color: string }[];
  image: string;
  category: string;
  deepDive: { title: string; desc: string; icon: string; color: string }[];
}

export const projectsData: Project[] = [
  {
    id: "real-estate",
    title: "Real Estate Property",
    subtitle: "Listing & Management Platform",
    description: "Developed a scalable property listing platform similar to NoBroker/99acres using Node.js, React.js, and PostgreSQL.",
    problem: "Existing platforms often lack real-time interaction and secure, transparent booking workflows. Users faced difficulties in managing multiple property listings and communicating securely with interested parties.",
    solution: "Designed secure REST APIs for property management, booking workflows, and user roles. Integrated Prisma ORM for optimized database handling and implemented real-time chat using Socket.IO.",
    metrics: [
      { label: "User Interaction", value: "Real-time" },
      { label: "Payment Success", value: "99.9%" }
    ],
    techStack: [
      { name: "Node.js", icon: "terminal", color: "text-green-400" },
      { name: "React", icon: "cycle", color: "text-accent-blue" },
      { name: "PostgreSQL", icon: "database", color: "text-accent-purple" },
      { name: "Socket.IO", icon: "forum", color: "text-blue-400" }
    ],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOR4kmIrry-A4Wx4bwgLtlzqjvDsNKNAY5x9a-P27X0ntFqHfM0UbD3W4n8zZMLuDYafcCFlJaXWweAcfqRLQBKTLDU42qTpdMpl4V0ki7CG_L03OSWlNwXd8-3-p_niyfcolOTvkyOPxDmkiFTeO_Z4SoSzB5DOXTB38blD7S5p97xxuXClbQ_WkK-s6CKnw1GmcKE89Avf2f5rf6hE5U4SFw-EFwWxCz_ncShqZ0kjAwcA2YBNpPrIM4_5j6JTE618Aqxlsomf0",
    category: "MERN Stack",
    deepDive: [
      { title: "Prisma ORM", desc: "Optimized complex queries and migrations for high-volume property data.", icon: "database", color: "text-accent-purple" },
      { title: "Razorpay", desc: "Secure payment gateway integration for subscriptions and bookings.", icon: "payments", color: "text-primary" }
    ]
  },
  {
    id: "wildfit",
    title: "WildFit Fitness",
    subtitle: "& Wellness Platform – Odoo 18",
    description: "Developed and customized Odoo modules for client onboarding, nutrition plan automation, and transformation program tracking.",
    problem: "Managing nutrition plans and client transformation data manually was time-consuming and prone to errors. The client needed an integrated system to track progress and automate workflows.",
    solution: "Implemented trainer/admin dashboards, role-based access control (RBAC), and optimized database queries to improve overall system performance within Odoo 18.",
    metrics: [
      { label: "Workflow Efficiency", value: "+60%" },
      { label: "Data Accuracy", value: "100%" }
    ],
    techStack: [
      { name: "Odoo 18", icon: "settings", color: "text-accent-purple" },
      { name: "Python", icon: "terminal", color: "text-blue-400" },
      { name: "PostgreSQL", icon: "database", color: "text-accent-blue" }
    ],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOnt8IF4MmtRXxQBcoVoGzmV5n-ErwegI6Kdhe1t9EU_t5OwS6I_wUsBBnKuCFu6UsulF6MaYg_DAksU5PLXDvjCWt1D4tBNIanV55lagQH_l38fHAHO49VjzLpJJliCwQC7qwBbWskaBcKIgYG5Kx7-w2oWa0aOiSTZf6JvBCRv6_CU_wG_pxlOHCD4RAquGJwZc-IZgseM707a0Yv4ZNZKf_4UTu4v6dUpYOFWMvD2clWmi_7Sn50hPLNf1fXEeuEu6xJ1MRzio",
    category: "Odoo ERP",
    deepDive: [
      { title: "Custom Modules", desc: "Engineered specific Odoo components for fitness-specific logic.", icon: "widgets", color: "text-primary" },
      { title: "Admin Dashboard", desc: "Real-time tracking of client transformation metrics.", icon: "dashboard", color: "text-accent-blue" }
    ]
  },
  {
    id: "ot-sync",
    title: "OT Video Management",
    subtitle: "Server Sync and Configuration",
    description: "Built a hospital OT system to securely sync high-definition surgery videos to central servers over Wi-Fi.",
    problem: "Securely transferring high-definition surgical videos in real-time over unreliable Wi-Fi networks was a major challenge for surgical documentation.",
    solution: "Automated backups using rsync and developed backend services in Node.js with a responsive React.js interface to monitor sync status.",
    metrics: [
      { label: "Automated Sync", value: "100%" },
      { label: "Sync Reliability", value: "99.9%" }
    ],
    techStack: [
      { name: "Node.js", icon: "terminal", color: "text-green-400" },
      { name: "React", icon: "cycle", color: "text-accent-blue" },
      { name: "rsync", icon: "sync_alt", color: "text-primary" }
    ],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBaB5zW3ChEWtQi8KIViDbSnC0AXOXLuGPpB5Iz81UgLKv32TfcoScHSO7m2K3YyIoe58PfScJFtbVRDnVMQibiDW-_7HvtOTm_IFDE1ZIbhngIquLoP4IUnACc347LcfsQh-y242ldTgLuPxsiPOcwhUWzujcnzGgE6W_YiL9sG8FooxrO9CoI00_tJgCY4_HpT9ofS1XPqr0YwFLLxp4QVyAlMcaZvPC_u4nJ5coBu4ND4XuNX93_xegrd-smwbcjuY3zFY_IuQ0",
    category: "Full-Stack",
    deepDive: [
      { title: "rsync Automation", desc: "Robust delta-transfer protocol for reliable sync over Wi-Fi.", icon: "sync", color: "text-accent-blue" },
      { title: "Secure Backend", desc: "Node.js services with encryption for medical data safety.", icon: "security", color: "text-accent-purple" }
    ]
  },
  {
    id: "ot-recording",
    title: "OT Surgical",
    subtitle: "Recording System",
    description: "Created a real-time surgical video recording and playback system using Node.js, React.js, and WebRTC.",
    problem: "Surgery recording systems require extremely low latency and reliable playback for medical reviews and training, often failing in high-load hospital environments.",
    solution: "Leveraged WebRTC for real-time low-latency recording and ensured reliable local/network operations with Node.js.",
    metrics: [
      { label: "Recording Latency", value: "<100ms" },
      { label: "Playback Stability", value: "High" }
    ],
    techStack: [
      { name: "Node.js", icon: "terminal", color: "text-green-400" },
      { name: "React", icon: "cycle", color: "text-accent-blue" },
      { name: "WebRTC", icon: "videocam", color: "text-accent-purple" }
    ],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDertwP_KF6UJPm2dM0EjEkI4hpTIJ9bZo-GRwoQt8PfU4rO6brReDUjCC_FveCJ4WBMk3PzB8Bhy02TVPvsTX3ZBiJWIUnDooAKQnvuWWwU-BQ1iSA0a5WwXxahvt4YpLzf6H6iRVhZ3blOXRQhLA072B4an4B03KSqi_Qo_KL5FEIbIPVuhucqhyULmPiOyZCxGwmtd3XPDQ9RqL1sEEwNiZB9OCfPLnZ-0N4mrcIYUK4AW4vT9ERH3BVXuUqAGzQMUX7OljMZLg",
    category: "Full-Stack",
    deepDive: [
      { title: "WebRTC Engine", desc: "Peer-to-peer recording technology for minimal latency.", icon: "speed", color: "text-primary" },
      { title: "Local Cache", desc: "Reliable fallback mechanism for network disruptions.", icon: "save", color: "text-accent-blue" }
    ]
  },
  {
    id: "hospitality",
    title: "Hospitality Platform",
    subtitle: "Development",
    description: "Developed a hotel booking and guest management platform using FastAPI, React.js, and PostgreSQL.",
    problem: "Hospitality systems struggle with real-time room availability synchronization and secure guest data management.",
    solution: "Engineered secure APIs with FastAPI, built role-based dashboards, and optimized PostgreSQL performance for high-concurrency booking tasks.",
    metrics: [
      { label: "Response Time", value: "<50ms" },
      { label: "Database Speed", value: "Optimized" }
    ],
    techStack: [
      { name: "FastAPI", icon: "rocket", color: "text-accent-purple" },
      { name: "React", icon: "cycle", color: "text-accent-blue" },
      { name: "PostgreSQL", icon: "database", color: "text-blue-400" }
    ],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOMCfhP0joZ2ahunKz5I9sGsrjsl6lj7ZnRDVqF4aEDRqDBo6ekQjOvYI5ecufWzFt2Aa1lzgvBVhboRpBA84JU5SU0FHvM1CzWdVIRgPtHP8v1HFz3O3IUbk_P3m5_ZK755WOXFQ4AgH-xy-bP5p6c6HwOz6zosJ3UShP7Mh23BIXh2XQgTSIAcVtoIJTBLoD4tTNq7GB8evSKl1Ewp7lEOPJkm0CdIzOq-WgqxiWL9GR_accc23ZwB0RDXHPdtBLQeusSHUAi48",
    category: "Python/FastAPI",
    deepDive: [
      { title: "API Performance", desc: "FastAPI's asynchronous features for rapid booking response.", icon: "bolt", color: "text-primary" },
      { title: "Guest RBAC", desc: "Strict data privacy with advanced role-based access.", icon: "admin_panel_settings", color: "text-accent-blue" }
    ]
  },
  {
    id: "odoo-erp",
    title: "Odoo ERP",
    subtitle: "Oil Manufacturing",
    description: "Implemented ERP workflows for MRP automation, batch-level traceability, and real-time reporting.",
    problem: "Manufacturing firms often struggle with inventory leakage and lack of batch-level traceability in their supply chain.",
    solution: "Customized Odoo modules for MRP automation and automated replenishment alerts to streamline production workflows.",
    metrics: [
      { label: "MRP Automation", value: "100%" },
      { label: "Traceability", value: "Batch-level" }
    ],
    techStack: [
      { name: "Odoo", icon: "settings", color: "text-accent-purple" },
      { name: "Python", icon: "terminal", color: "text-blue-400" },
      { name: "PostgreSQL", icon: "database", color: "text-accent-blue" }
    ],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOnt8IF4MmtRXxQBcoVoGzmV5n-ErwegI6Kdhe1t9EU_t5OwS6I_wUsBBnKuCFu6UsulF6MaYg_DAksU5PLXDvjCWt1D4tBNIanV55lagQH_l38fHAHO49VjzLpJJliCwQC7qwBbWskaBcKIgYG5Kx7-w2oWa0aOiSTZf6JvBCRv6_CU_wG_pxlOHCD4RAquGJwZc-IZgseM707a0Yv4ZNZKf_4UTu4v6dUpYOFWMvD2clWmi_7Sn50hPLNf1fXEeuEu6xJ1MRzio",
    category: "Odoo ERP",
    deepDive: [
      { title: "MRP Flow", desc: "Automated manufacturing resource planning for oil production.", icon: "factory", color: "text-primary" },
      { title: "Real-time Reporting", desc: "Live dashboard for manufacturing efficiency tracking.", icon: "assessment", color: "text-accent-blue" }
    ]
  }
];
