import { t, type Dictionary } from "intlayer";

const aboutContent = {
    key: "about",
    content: {
        metaTitle: t({
            en: "About Me",
            tr: "Hakkımda",
        }),
        metaDescription: t({
            en: "Software Developer with a focus on Full Stack (Next.js/Node.js) and Data Science (Python). Experience building SaaS platforms from scratch, architecting ETL pipelines on Google Cloud, and deploying CI/CD workflows.",
            tr: "Full Stack (Next.js/Node.js) ve Veri Bilimi (Python) odaklı Yazılım Geliştirici. Sıfırdan SaaS platformları oluşturma, Google Cloud'da ETL işlem hatları mimarisi ve CI/CD iş akışları dağıtma deneyimi.",
        }),
        slug: t({
            en: "about",
            tr: "hakkimda",
        }),
        name: t({
            en: "Hakan İspir",
            tr: "Hakan İspir",
        }),
        pageTitle: t({
            en: "About Me",
            tr: "Hakkımda",
        }),
        jobTitle: t({
            en: "Full-Stack Software Engineer | AI Engineer",
            tr: "Full-Stack Yazılım Mühendisi | Yapay Zeka Mühendisi",
        }),
        profile: t({
            en: "Full-Stack Software Engineer with production experience architecting B2B SaaS platforms, automated GCP CI/CD pipelines (>99.9% uptime SLA), and enterprise ERP data workflows. Combines type-safe Next.js/TypeScript delivery and LLM API integration with applied machine learning and optimization systems in PyTorch, Polars, and SAP S/4HANA.",
            tr: "B2B SaaS platformleri mimaristik olarak mimarleştirme, otomatik GCP CI/CD pipeline'ları (>99.9% uptime SLA) ve kurumsal ERP veri iş akışları deneyimi olan Full-Stack Yazılım Mühendisi. Type-safe Next.js/TypeScript teslimatı ve LLM API entegrasyonu ile PyTorch, Polars ve SAP S/4HANA'da uygulama makine öğrenimi ve optimizasyon sistemi birleştirir.",
        }),
        skillsTitle: t({
            en: "Skills",
            tr: "Yetenekler",
        }),
        experienceTitle: t({
            en: "Work Experience",
            tr: "İş Deneyimi",
        }),
        educationTitle: t({
            en: "Education",
            tr: "Eğitim",
        }),
        licensesTitle: t({
            en: "Licenses & Certifications",
            tr: "Lisanslar ve Sertifikalar",
        }),
        languagesTitle: t({
            en: "Languages",
            tr: "Diller",
        }),
        volunteeringTitle: t({
            en: "Volunteering & Leadership",
            tr: "Gönüllülük ve Liderlik",
        }),
        resumeTitle: t({
            en: "Resume",
            tr: "Özgeçmiş",
        }),
        skills: [
            "Python",
            "JavaScript",
            "TypeScript",
            "SQL",
            "React",
            "Next.js (App Router)",
            "HTML5",
            "Tailwind CSS",
            "Node.js",
            "TanStack Query",
            "Zustand",
            "FastAPI",
            "PostgreSQL (Neon)",
            "Drizzle ORM",
            "PyTorch",
            "LightGBM",
            "Scikit-learn",
            "Pandas",
            "Polars",
            "NumPy",
            "Google Cloud (GCP)",
            "Docker",
            "SAP S/4HANA",
            "Odoo ERP",
            "Power BI",
            "Microsoft Excel",
        ],
        experience: [
            {
                company: t({ en: "KORU IMPACT", tr: "Koru Impact" }),
                role: t({
                    en: "Founding Software Engineer",
                    tr: "Kurucu Yazılım Mühendisi",
                }),
                period: t({
                    en: "Sept 2025 – Current",
                    tr: "Eyl 2025 – Günümüz",
                }),
                description: t({
                    en: "Architecting data infrastructure and ETL services with Python/GCloud, building a full-stack analytics dashboard, and integrating AI capabilities for predictive modeling.",
                    tr: "Python/GCloud ile veri altyapısı ve ETL hizmetleri tasarlamak, tam yığın bir analiz panosu oluşturmak ve tahmine dayalı modelleme için yapay zeka yeteneklerini entegre etmek.",
                }),
            },
            {
                company: t({ en: "KORU IMPACT", tr: "Koru Impact" }),
                role: t({
                    en: "Software Engineer Intern",
                    tr: "Yazılım Mühendisi Stajyeri",
                }),
                period: t({
                    en: "July 2025 – Sept 2025",
                    tr: "Tem 2025 – Eyl 2025",
                }),
                description: t({
                    en: "Built the core SaaS platform using Next.js, engineered a CI/CD pipeline on GCP, and developed advanced features like a custom CMS with an AI editor and a Gemini chatbot.",
                    tr: "Next.js kullanarak temel SaaS platformunu oluşturdum, GCP üzerinde bir CI/CD işlem hattı tasarladım ve yapay zeka editörlü özel bir CMS ve bir Gemini sohbet botu gibi gelişmiş özellikler geliştirdim.",
                }),
            },
            {
                company: t({ en: "IC İÇTAŞ / IC HOLDING", tr: "IC İçtaş / IC Holding" }),
                role: t({
                    en: "Industrial Engineering Intern",
                    tr: "Muhendislik Stajyeri",
                }),
                period: t({
                    en: "Aug 2026 – Sept 2026",
                    tr: "Ağu 2026 – Eyl 2026",
                }),
                description: t({
                    en: "Analyzed inventory and dwell-time data across 1,250 inactive SKUs in SAP S/4HANA and Excel, uncovering $2.82M in immobilized working capital and isolating 78.37% concentration via Pareto analysis. Structured data-hygiene validation rules across relational ERP master tables and supported Power BI DAX reporting pipelines for cross-project capital optimization.",
                    tr: "SAP S/4HANA ve Excel üzerindeki 1.250 pasif SKU'nun envanter ve dwell-time verilerini analiz ederek $2.82M kıt çalışing maliyetleri keşfettilen ve Pareto analiziyle %78.37 konsantrasyonu izole ettim. İlişkisel ERP master tabloları için veri hijyeni doğrulama kuralları yap ve projeler arası sermaye optimizasyonu için Power BI DAX raporlama pipeline'ını destekledim.",
                }),
            },
            {
                company: t({ en: "Gini Talent", tr: "Gini Talent" }),
                role: t({
                    en: "Machine Learning Search Evaluation Specialist (Contract)",
                    tr: "Makine Öğrenmesi Arama Değerlendirme Uzmanı (Ucretsiz)",
                }),
                period: t({ en: "2024 – 2025", tr: "2024 – 2025" }),
                description: t({
                    en: "Audited ranking outputs and relevance benchmarks of proprietary machine learning search models across thousands of complex natural language queries, improving training data validation accuracy.",
                    tr: "Binlerce karma doğal dil sorgusunun proprietà ML arama modellerinin ranking outputs ve relevance benchmarks'ını denetlemek, eğitim veri doğruluğunu iyileştirmek.",
                }),
            },
        ],
        education: {
            institution: t({
                en: "Marmara University",
                tr: "Marmara Üniversitesi",
            }),
            degree: t({
                en: "Bachelors of Industrial Engineering",
                tr: "Endüstri Mühendisliği Lisans Derecesi",
            }),
            period: t({ en: "2022 – 2026", tr: "2022 – 2026" }),
        },
        licenses: [
            t({
                en: "Deep Learning with PyTorch, Keras and Tensorflow - Professional Certificate (IBM-Coursera)",
                tr: "PyTorch, Keras ve Tensorflow ile Derin Öğrenme - Profesyonel Sertifika (IBM-Coursera)",
            }),
            t({
                en: "IT Automation with Python - Professional Certificate (Google-Coursera)",
                tr: "Python ile IT Otomasyonu - Profesyonel Sertifika (Google-Coursera)",
            }),
            t({
                en: "Front-End Developer - Professional Certificate (Meta-Coursera)",
                tr: "Ön Uç Geliştirici - Profesyonel Sertifika (Meta-Coursera)",
            }),
            t({
                en: "ODOO ERP Program Training (Marmara University)",
                tr: "ODOO ERP Programı Eğitimi (Marmara Üniversitesi)",
            }),
            t({
                en: "Traditional & Advanced Entrepreneurship Trainings (KOSGEB)",
                tr: "Geleneksel ve İleri Girişimcilik Eğitimleri (KOSGEB)",
            }),
        ],
        languages: [
            t({ en: "Turkish (Native)", tr: "Türkçe (Anadil)" }),
            t({ en: "English (Fluent, C1/C2)", tr: "İngilizce (Akıcı, C1/C2)" }),
            t({
                en: "Spanish (Intermediate, A2/B1)",
                tr: "İspanyolca (Orta, A2/B1)",
            }),
            t({ en: "German (Basics, A1/A2)", tr: "Almanca (Temel, A1/A2)" }),
        ],
        volunteering: [
            t({
                en: "DSC Development Committee (Member): 2023-2025",
                tr: "DSC Geliştirme Komitesi (Üye): 2023-2025",
            }),
            t({
                en: "MACSEC Career Committee (Member): 2023-2025",
                tr: "MACSEC Kariyer Komitesi (Üye): 2023-2025",
            }),
            t({
                en: "IEEE CS Committee (Member): 2023-2025",
                tr: "IEEE CS Komitesi (Üye): 2023-2025",
            }),
            t({
                en: "MieS Committee (Member): 2022-2023",
                tr: "MieS Komitesi (Üye): 2022-2023",
            }),
        ],
    },
} satisfies Dictionary;

export default aboutContent;