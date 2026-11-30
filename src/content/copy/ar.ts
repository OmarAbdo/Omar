import type { SiteCopy } from "./types.ts";

export const ar: SiteCopy = {
  chrome: {
    brand: "عمر عبده",
    skipLink: "انتقل إلى المحتوى",
    nav: {
      label: "القائمة الرئيسية",
      work: "الأعمال",
      projects: "المشاريع",
      writing: "مقالات",
      cv: "السيرة الذاتية",
      contact: "تواصل",
    },
    languageLabel: "اللغة",
    role: "مهندس برمجيات أول",
    city: "برلين",
    privacy: "الخصوصية",
  },
  home: {
    meta: {
      title: "عمر عبده · مهندس برمجيات أول في برلين",
      description:
        "مهندس برمجيات أول في برلين. أبني أنظمة موزعة وواجهات خلفية بلغة Go ومنتجات ذكاء اصطناعي لفرق في أوروبا والخليج.",
    },
    hero: {
      name: "عمر عبده",
      statement: "أبني أنظمة خلفية تستمر في العمل حتى عندما يتعطل جزء منها.",
      summary:
        "مهندس برمجيات أول بخبرة تسع سنوات في التقنية المالية والبرمجيات السحابية والذكاء الاصطناعي. أعمل بلغات Go وPython وTypeScript، ومتاح لوظائف عليا ومشاريع تعاقدية في أوروبا والخليج.",
      emailCta: "راسلني",
      cvCta: "السيرة الذاتية (PDF)",
    },
    figures: {
      label: "بالأرقام",
      entries: [
        {
          figure: "#3",
          caption: "بين 40 مكتبًا في ذلك العام. نظام مبيعات MacFit الذي قدته في Simon-Kucher.",
        },
        { figure: "59", caption: "نموذجًا خلف موجّه واحد في منصة تفكير، صُممت للسوق السعودي." },
        {
          figure: "52/52",
          caption: "محاولة تحايل رصدها Doctrine، محرك القواعد الذي بنيته لوكلاء البرمجة الذكية.",
        },
        { figure: "12+", caption: "مشروعًا في خمس دول مع وكالتي البرمجية Code Netro." },
      ],
    },
    work: {
      heading: "أعمال مختارة",
      entries: {
        "simon-kucher-macfit": {
          org: "Simon-Kucher",
          place: "بون",
          what: "نظام مبيعات MacFit",
          note: "توليت قيادة المشروع، وأصبح ثالث أكثر المشاريع ربحية بين مكاتب الشركة الأربعين في ذلك العام.",
        },
        "rbc-precision-pricing": {
          org: "Royal Bank of Canada",
          place: "عبر Simon-Kucher",
          what: "Precision Pricing",
          note: "محرك للتنبؤ والتحسين مع منظومة ETL، بلغة Python.",
        },
        "masarat-tafkeer": {
          org: "مسارات القابضة",
          place: "السعودية",
          what: "تفكير",
          note: "منصة ذكاء اصطناعي توجّه كل طلب عبر 59 نموذجًا ومساعدًا، صُممت للسوق السعودي.",
        },
        "lifeos-quik": {
          org: "LifeOS Labs",
          place: "برلين",
          what: "Quik",
          note: "تطبيق شامل للذكاء الاصطناعي يجمع أكثر من 44 نموذجًا مع ذاكرة متجهية وبيانية. قدت بناءه من التصميم في Figma حتى الإطلاق، بواجهة خلفية بلغة Go.",
        },
        "deloitte-tax-engine": {
          org: "Deloitte",
          place: "ألمانيا",
          what: "محرك ضريبي",
          note: "بنيته وقدمته إلى Deloitte خلال دراستي للماجستير.",
        },
        "andercore-onequote": {
          org: "Andercore",
          place: "برلين",
          what: "OneQuote",
          note: "سير عمل غير متزامن مدعوم بالذكاء الاصطناعي يتيح للموردين إعداد عروض الأسعار لعملائهم وحفظها.",
        },
        "kurnblick-papenburg": {
          org: "Kurnblick",
          place: "بادربورن",
          what: "منصة فعاليات Papenburg",
          note: "إدارة الفعاليات والتذاكر والمدفوعات الرقمية، باستخدام Vue وNuxt وTypeScript.",
        },
        "zenadmin-product": {
          org: "zenAdmin",
          place: "برلين",
          what: "إدارة المنتج",
          note: "ساعدت في إدارة المنتج.",
        },
        "code-netro": {
          org: "Code Netro",
          place: "عن بُعد",
          what: "وكالتي البرمجية",
          note: "أكثر من 12 مشروعًا في خمس دول، منها Ridee وEonity وSunnyWorld.",
        },
      },
    },
    projects: {
      heading: "مشاريعي",
      linkLabel: "دراسة الحالة (بالإنجليزية)",
      entries: {
        crystal: {
          tagline: "مخزن مفتاح وقيمة بخوارزمية Raft بلغة Go",
          summary:
            "انتخاب القائد، وتكرار السجل، وسجل كتابة مسبقة يصمد أمام الأعطال، ولقطات حالة، وقراءات خطية. مُختبر على عناقيد حقيقية متعددة العقد.",
          proof: "الأقسام 5 إلى 8 من ورقة Raft",
        },
        loom: {
          tagline: "سوق تذاكر قائم على الأحداث",
          summary:
            "ست خدمات على Kubernetes، وSaga منسقة عبر Kafka، وعقود Avro، وقاعدة بيانات Postgres لكل خدمة، وكل قرار موثق في ADR.",
          proof: "6 خدمات، Saga عبر Kafka",
        },
        doctrine: {
          tagline: "قواعد لا يستطيع وكيل البرمجة الذكي التحايل عليها",
          summary:
            "خطافات Git وبوابات CI تُلزم Claude Code بكتابة الاختبارات أولًا، وبكود مقروء، وبتغييرات صغيرة تخضع للمراجعة.",
          proof: "رصد 52 من 52 محاولة تحايل",
        },
        luqman: {
          tagline: "إشارات يجب أن تثبت نفسها أولًا",
          summary:
            "إطار بحثي لبيانات السوق يجب أن تجتاز فيه كل خاصية الاختبار نفسه على ثمانية أسهم خارج عينة التدريب قبل أن يستخدمها أي نموذج.",
          proof: "8 أسهم، تقييم متدرج عبر الزمن",
        },
      },
    },
    contact: {
      heading: "توظّف أو تحتاج إلى بناء نظام؟",
      body: "أخبرني بما تعمل عليه. أقيم في برلين، ومستعد للعمل مع فرق في الإمارات ودول الخليج، عن بُعد أو بالانتقال.",
      cvPdf: "السيرة الذاتية (PDF)",
      elsewhere: "روابط",
    },
    writing: {
      heading: "مقالات",
      allLink: "كل المقالات",
      minutes: "دقائق قراءة",
      languageNote: "بالإنجليزية",
    },
  },
};
