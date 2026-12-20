// Contenu traduit de la page Activités. Les composants (ActivitiesIntro,
// ActivityGrid) reçoivent ce contenu en props depuis Activities.jsx — aucun
// texte en dur dans les composants. Voir front/src/i18n/README.md pour la
// convention.
//
// Note : les noms des quatre métiers (Transaction Advisory, Private Equity,
// Commodities Trading, Real Estate Advisory) sont des appellations de
// segments d'activité financière d'usage international ; comme le fait déjà
// la version française, ils restent en anglais dans les 5 langues. Seules
// les descriptions sont traduites.
export const ACTIVITIES_CONTENT = {
  fr: {
    intro: {
      eyebrow: "Nos métiers",
      title: "Quatre métiers, une même discipline d'exécution",
      lead: "Conseil, capital, flux physiques et actifs réels : nous opérons quatre lignes de métier complémentaires, reliées par une même rigueur institutionnelle et une même ambition panafricaine.",
    },
    grid: {
      ariaLabel: "Nos quatre métiers",
      activities: [
        {
          title: "Transaction Advisory",
          description:
            "Nous conseillons entreprises et actionnaires dans leurs opérations de fusions-acquisitions, leurs levées de capitaux et leurs due diligences, avec une exigence d'exécution institutionnelle.",
        },
        {
          title: "Private Equity",
          description:
            "Nous déployons du capital de croissance patient au service des PME et des futurs champions africains, de l'investissement jusqu'à la création de valeur.",
        },
        {
          title: "Commodities Trading",
          description:
            "Nous structurons des flux commerciaux et des corridors d'approvisionnement fiables, au service des échanges entre l'Afrique et ses partenaires économiques.",
        },
        {
          title: "Real Estate Advisory",
          description:
            "Nous conseillons investisseurs et promoteurs sur leurs acquisitions immobilières et la structuration de portefeuilles d'actifs générateurs de valeur.",
        },
      ],
    },
  },
  en: {
    intro: {
      eyebrow: "Our businesses",
      title: "Four businesses, one discipline of execution",
      lead: "Advisory, capital, physical flows and real assets: we operate four complementary lines of business, bound by the same institutional rigor and the same pan-African ambition.",
    },
    grid: {
      ariaLabel: "Our four businesses",
      activities: [
        {
          title: "Transaction Advisory",
          description:
            "We advise companies and shareholders on their mergers and acquisitions, capital raises and due diligence processes, with a demand for institutional-grade execution.",
        },
        {
          title: "Private Equity",
          description:
            "We deploy patient growth capital in support of SMEs and Africa's future champions, from investment through to value creation.",
        },
        {
          title: "Commodities Trading",
          description:
            "We structure trade flows and reliable supply corridors, serving exchanges between Africa and its economic partners.",
        },
        {
          title: "Real Estate Advisory",
          description:
            "We advise investors and developers on their real estate acquisitions and the structuring of value-generating asset portfolios.",
        },
      ],
    },
  },
  es: {
    intro: {
      eyebrow: "Nuestras actividades",
      title: "Cuatro actividades, una misma disciplina de ejecución",
      lead: "Asesoría, capital, flujos físicos y activos reales: operamos cuatro líneas de negocio complementarias, unidas por el mismo rigor institucional y la misma ambición panafricana.",
    },
    grid: {
      ariaLabel: "Nuestras cuatro actividades",
      activities: [
        {
          title: "Transaction Advisory",
          description:
            "Asesoramos a empresas y accionistas en sus operaciones de fusiones y adquisiciones, sus levantamientos de capital y sus procesos de due diligence, con una exigencia de ejecución institucional.",
        },
        {
          title: "Private Equity",
          description:
            "Desplegamos capital de crecimiento paciente al servicio de las pymes y los futuros campeones africanos, desde la inversión hasta la creación de valor.",
        },
        {
          title: "Commodities Trading",
          description:
            "Estructuramos flujos comerciales y corredores de abastecimiento fiables, al servicio de los intercambios entre África y sus socios económicos.",
        },
        {
          title: "Real Estate Advisory",
          description:
            "Asesoramos a inversores y promotores en sus adquisiciones inmobiliarias y en la estructuración de carteras de activos generadoras de valor.",
        },
      ],
    },
  },
  pt: {
    intro: {
      eyebrow: "Nossas atividades",
      title: "Quatro atividades, uma mesma disciplina de execução",
      lead: "Assessoria, capital, fluxos físicos e ativos reais: operamos quatro linhas de negócio complementares, unidas pelo mesmo rigor institucional e pela mesma ambição pan-africana.",
    },
    grid: {
      ariaLabel: "Nossas quatro atividades",
      activities: [
        {
          title: "Transaction Advisory",
          description:
            "Assessoramos empresas e acionistas em suas operações de fusões e aquisições, suas captações de capital e seus processos de due diligence, com uma exigência de execução institucional.",
        },
        {
          title: "Private Equity",
          description:
            "Implantamos capital de crescimento paciente a serviço das PME e dos futuros campeões africanos, do investimento até a criação de valor.",
        },
        {
          title: "Commodities Trading",
          description:
            "Estruturamos fluxos comerciais e corredores de abastecimento confiáveis, a serviço das trocas entre a África e seus parceiros econômicos.",
        },
        {
          title: "Real Estate Advisory",
          description:
            "Assessoramos investidores e incorporadores em suas aquisições imobiliárias e na estruturação de carteiras de ativos geradoras de valor.",
        },
      ],
    },
  },
  ar: {
    intro: {
      eyebrow: "أنشطتنا",
      title: "أربعة أنشطة، انضباط تنفيذي واحد",
      lead: "الاستشارة، ورأس المال، والتدفقات المادية، والأصول العقارية: نُدير أربعة خطوط أعمال متكاملة، تجمعها صرامة مؤسسية واحدة وطموح واحد يشمل القارة الأفريقية بأكملها.",
    },
    grid: {
      ariaLabel: "أنشطتنا الأربعة",
      activities: [
        {
          title: "Transaction Advisory",
          description:
            "نقدم الاستشارة للشركات والمساهمين في عمليات الاندماج والاستحواذ، وعمليات جمع رؤوس الأموال، وعمليات التدقيق الواجب، بمعايير تنفيذ مؤسسية صارمة.",
        },
        {
          title: "Private Equity",
          description:
            "ننشر رأس مال نمو صبور في خدمة الشركات الصغيرة والمتوسطة والأبطال الأفارقة المستقبليين، من الاستثمار وحتى خلق القيمة.",
        },
        {
          title: "Commodities Trading",
          description:
            "نقوم بهيكلة التدفقات التجارية وممرات التوريد الموثوقة، في خدمة المبادلات بين أفريقيا وشركائها الاقتصاديين.",
        },
        {
          title: "Real Estate Advisory",
          description:
            "نقدم الاستشارة للمستثمرين والمطورين في عمليات استحواذهم العقاري وهيكلة محافظ الأصول المولدة للقيمة.",
        },
      ],
    },
  },
};
