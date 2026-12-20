// Contenu traduit de la page Politique de confidentialité. Privacy.jsx lit
// ce contenu via useLang() — aucun texte en dur dans le composant. Voir
// front/src/i18n/README.md pour la convention, et front/src/pages/Home/content.js
// pour le pattern de référence.
//
// Chaque `section.body` est soit une chaîne simple, soit un tableau de
// segments (chaîne brute, { type: "link", to, text } ou { type: "bold", text })
// pour les deux sections qui contiennent un lien interne et/ou du texte en
// gras. Privacy.jsx les assemble avec <Link>/<strong> au rendu.
//
// IMPORTANT (principe d'honnêteté pré-lancement, voir README.md du dossier) :
// chaque traduction doit porter EXACTEMENT les mêmes affirmations juridiques
// que la version fr (rien d'ajouté, rien de retiré, rien de précisé en plus).
export const PRIVACY_CONTENT = {
  fr: {
    eyebrow: "Confidentialité",
    title: "Politique de confidentialité",
    intro:
      "Uzima Capital Holdings est un groupe en phase de pré-lancement. Cette page explique, en toute transparence, ce qui est vrai aujourd'hui concernant vos données, et ce qui sera formalisé lors du lancement officiel du groupe.",
    sections: [
      {
        title: "Qui sommes-nous",
        body: "Uzima Capital Holdings est un groupe d'investissement panafricain en phase d'installation institutionnelle (siège en cours d'installation à Abidjan, Côte d'Ivoire). Les mentions légales complètes (raison sociale, numéro d'immatriculation, représentant légal, responsable de la publication) seront publiées sur cette page au lancement officiel du groupe.",
      },
      {
        title: "Données collectées aujourd'hui",
        body: [
          "Le seul endroit du site qui collecte des informations est le ",
          { type: "link", to: "/contact", text: "formulaire de contact" },
          " (nom, email, organisation, message). À ce stade pré-lancement, ce formulaire n'est ",
          {
            type: "bold",
            text: "relié à aucun service d'envoi ni serveur",
          },
          " : rien de ce que vous y saisissez n'est transmis, stocké ou traité, ni par nous ni par un tiers. Le reste du site ne collecte aucune autre donnée : pas de cookie, pas d'outil de mesure d'audience, pas de traceur publicitaire.",
        ],
      },
      {
        title: "Ce qui changera au lancement",
        body: "Lorsque le formulaire de contact sera effectivement connecté à un service d'envoi, les données saisies (nom, email, organisation, message) seront traitées dans le seul but de répondre à votre demande, conservées uniquement le temps nécessaire à ce traitement, et ne seront ni vendues ni partagées avec des tiers à des fins commerciales. Si le site ajoute un jour des cookies ou outils de mesure d'audience, cette page sera mise à jour en conséquence avant leur activation.",
      },
      {
        title: "Vos droits",
        body: "Conformément aux principes applicables en matière de protection des données personnelles (notamment ceux du RGPD), vous disposez, une fois le groupe officiellement lancé, d'un droit d'accès, de rectification, d'effacement et d'opposition concernant toute donnée vous concernant. Les modalités précises d'exercice de ces droits (contact dédié, délai de réponse) seront détaillées sur cette page au lancement officiel.",
      },
      {
        title: "Hébergement",
        body: "Ce site est hébergé sur GitHub Pages (GitHub, Inc.). Comme tout hébergeur web, GitHub Pages peut collecter des informations techniques standard liées aux requêtes serveur (adresse IP, user-agent) indépendamment de ce site ; se référer à la politique de confidentialité de GitHub pour plus de détails.",
      },
      {
        title: "Nous contacter",
        body: [
          "Pour toute question relative à cette page, utilisez le ",
          { type: "link", to: "/contact", text: "formulaire de contact" },
          ".",
        ],
      },
    ],
    updated:
      "Dernière mise à jour : décembre 2026. Cette page évoluera avant le lancement officiel du groupe.",
  },
  en: {
    eyebrow: "Privacy",
    title: "Privacy Policy",
    intro:
      "Uzima Capital Holdings is a group in its pre-launch phase. This page explains, in full transparency, what is true today regarding your data, and what will be formalized at the group's official launch.",
    sections: [
      {
        title: "Who we are",
        body: "Uzima Capital Holdings is a pan-African investment group in the process of institutional setup (head office currently being established in Abidjan, Côte d'Ivoire). The complete legal notice (corporate name, registration number, legal representative, publication director) will be published on this page at the group's official launch.",
      },
      {
        title: "Data collected today",
        body: [
          "The only place on this site that collects information is the ",
          { type: "link", to: "/contact", text: "contact form" },
          " (name, email, organization, message). At this pre-launch stage, this form is ",
          {
            type: "bold",
            text: "not connected to any sending service or server",
          },
          ": nothing you enter here is transmitted, stored or processed, by us or by any third party. The rest of the site collects no other data: no cookies, no audience-measurement tool, no advertising tracker.",
        ],
      },
      {
        title: "What will change at launch",
        body: "Once the contact form is actually connected to a sending service, the data entered (name, email, organization, message) will be processed for the sole purpose of responding to your request, retained only for as long as necessary for that purpose, and will not be sold or shared with third parties for commercial purposes. If the site ever adds cookies or audience-measurement tools, this page will be updated accordingly before they are activated.",
      },
      {
        title: "Your rights",
        body: "In accordance with the principles applicable to the protection of personal data (notably those of the GDPR), you will have, once the group is officially launched, a right of access, rectification, erasure and objection regarding any data concerning you. The precise arrangements for exercising these rights (dedicated contact, response time) will be detailed on this page at the official launch.",
      },
      {
        title: "Hosting",
        body: "This site is hosted on GitHub Pages (GitHub, Inc.). Like any web host, GitHub Pages may collect standard technical information related to server requests (IP address, user agent) independently of this site; refer to GitHub's privacy policy for further details.",
      },
      {
        title: "Contact us",
        body: [
          "For any question regarding this page, use the ",
          { type: "link", to: "/contact", text: "contact form" },
          ".",
        ],
      },
    ],
    updated:
      "Last updated: December 2026. This page will evolve before the group's official launch.",
  },
  es: {
    eyebrow: "Privacidad",
    title: "Política de privacidad",
    intro:
      "Uzima Capital Holdings es un grupo en fase de prelanzamiento. Esta página explica, con total transparencia, lo que es cierto hoy respecto a sus datos, y lo que se formalizará en el lanzamiento oficial del grupo.",
    sections: [
      {
        title: "Quiénes somos",
        body: "Uzima Capital Holdings es un grupo de inversión panafricano en proceso de instalación institucional (sede en fase de instalación en Abiyán, Costa de Marfil). El aviso legal completo (razón social, número de registro, representante legal, responsable de la publicación) se publicará en esta página en el lanzamiento oficial del grupo.",
      },
      {
        title: "Datos recopilados hoy",
        body: [
          "El único lugar del sitio que recopila información es el ",
          { type: "link", to: "/contact", text: "formulario de contacto" },
          " (nombre, correo electrónico, organización, mensaje). En esta etapa de prelanzamiento, este formulario ",
          {
            type: "bold",
            text: "no está conectado a ningún servicio de envío ni servidor",
          },
          ": nada de lo que introduzca aquí se transmite, almacena o procesa, ni por nosotros ni por terceros. El resto del sitio no recopila ningún otro dato: sin cookies, sin herramientas de medición de audiencia, sin rastreadores publicitarios.",
        ],
      },
      {
        title: "Lo que cambiará en el lanzamiento",
        body: "Cuando el formulario de contacto esté efectivamente conectado a un servicio de envío, los datos introducidos (nombre, correo electrónico, organización, mensaje) se tratarán con el único fin de responder a su solicitud, se conservarán únicamente durante el tiempo necesario para ese tratamiento, y no se venderán ni compartirán con terceros con fines comerciales. Si el sitio llegara a añadir cookies o herramientas de medición de audiencia, esta página se actualizará en consecuencia antes de su activación.",
      },
      {
        title: "Sus derechos",
        body: "De conformidad con los principios aplicables en materia de protección de datos personales (en particular los del RGPD), usted dispondrá, una vez que el grupo se lance oficialmente, de un derecho de acceso, rectificación, supresión y oposición respecto a cualquier dato que le concierna. Las modalidades precisas para ejercer estos derechos (contacto dedicado, plazo de respuesta) se detallarán en esta página en el lanzamiento oficial.",
      },
      {
        title: "Alojamiento",
        body: "Este sitio está alojado en GitHub Pages (GitHub, Inc.). Como cualquier proveedor de alojamiento web, GitHub Pages puede recopilar información técnica estándar relacionada con las solicitudes al servidor (dirección IP, user-agent) de forma independiente a este sitio; consulte la política de privacidad de GitHub para más detalles.",
      },
      {
        title: "Contáctenos",
        body: [
          "Para cualquier pregunta relativa a esta página, utilice el ",
          { type: "link", to: "/contact", text: "formulario de contacto" },
          ".",
        ],
      },
    ],
    updated:
      "Última actualización: diciembre de 2026. Esta página evolucionará antes del lanzamiento oficial del grupo.",
  },
  pt: {
    eyebrow: "Privacidade",
    title: "Política de privacidade",
    intro:
      "A Uzima Capital Holdings é um grupo em fase de pré-lançamento. Esta página explica, com total transparência, o que é verdadeiro hoje em relação aos seus dados, e o que será formalizado no lançamento oficial do grupo.",
    sections: [
      {
        title: "Quem somos",
        body: "A Uzima Capital Holdings é um grupo de investimento pan-africano em processo de instalação institucional (sede em fase de instalação em Abidjã, Costa do Marfim). O aviso legal completo (razão social, número de registro, representante legal, responsável pela publicação) será publicado nesta página no lançamento oficial do grupo.",
      },
      {
        title: "Dados coletados hoje",
        body: [
          "O único local do site que coleta informações é o ",
          { type: "link", to: "/contact", text: "formulário de contato" },
          " (nome, e-mail, organização, mensagem). Nesta fase de pré-lançamento, este formulário não está ",
          {
            type: "bold",
            text: "conectado a nenhum serviço de envio nem servidor",
          },
          ": nada do que você insere aqui é transmitido, armazenado ou tratado, nem por nós nem por terceiros. O restante do site não coleta nenhum outro dado: sem cookies, sem ferramenta de medição de audiência, sem rastreador publicitário.",
        ],
      },
      {
        title: "O que mudará no lançamento",
        body: "Quando o formulário de contato estiver efetivamente conectado a um serviço de envio, os dados inseridos (nome, e-mail, organização, mensagem) serão tratados com a única finalidade de responder à sua solicitação, conservados apenas pelo tempo necessário para esse tratamento, e não serão vendidos nem compartilhados com terceiros para fins comerciais. Se o site algum dia adicionar cookies ou ferramentas de medição de audiência, esta página será atualizada em conformidade antes de sua ativação.",
      },
      {
        title: "Seus direitos",
        body: "Em conformidade com os princípios aplicáveis à proteção de dados pessoais (especialmente os do RGPD), você terá, uma vez que o grupo seja oficialmente lançado, direito de acesso, retificação, eliminação e oposição em relação a qualquer dado que diga respeito a você. As modalidades precisas para o exercício desses direitos (contato dedicado, prazo de resposta) serão detalhadas nesta página no lançamento oficial.",
      },
      {
        title: "Hospedagem",
        body: "Este site é hospedado no GitHub Pages (GitHub, Inc.). Como qualquer provedor de hospedagem web, o GitHub Pages pode coletar informações técnicas padrão relacionadas às solicitações do servidor (endereço IP, user-agent) independentemente deste site; consulte a política de privacidade do GitHub para mais detalhes.",
      },
      {
        title: "Fale conosco",
        body: [
          "Para qualquer dúvida relativa a esta página, utilize o ",
          { type: "link", to: "/contact", text: "formulário de contato" },
          ".",
        ],
      },
    ],
    updated:
      "Última atualização: dezembro de 2026. Esta página evoluirá antes do lançamento oficial do grupo.",
  },
  ar: {
    eyebrow: "الخصوصية",
    title: "سياسة الخصوصية",
    intro:
      "مجموعة Uzima Capital Holdings هي مجموعة في مرحلة ما قبل الإطلاق. توضح هذه الصفحة، بكل شفافية، ما هو صحيح اليوم بخصوص بياناتكم، وما سيتم إضفاء الطابع الرسمي عليه عند الإطلاق الرسمي للمجموعة.",
    sections: [
      {
        title: "من نحن",
        body: "مجموعة Uzima Capital Holdings هي مجموعة استثمارية لعموم أفريقيا في طور التأسيس المؤسسي (المقر الرئيسي قيد التأسيس في أبيدجان، ساحل العاج). سيتم نشر البيانات القانونية الكاملة (الاسم التجاري، رقم التسجيل، الممثل القانوني، المسؤول عن النشر) على هذه الصفحة عند الإطلاق الرسمي للمجموعة.",
      },
      {
        title: "البيانات التي يتم جمعها اليوم",
        body: [
          "المكان الوحيد في الموقع الذي يجمع معلومات هو ",
          { type: "link", to: "/contact", text: "نموذج الاتصال" },
          " (الاسم، البريد الإلكتروني، المؤسسة، الرسالة). في هذه المرحلة السابقة للإطلاق، هذا النموذج ",
          {
            type: "bold",
            text: "غير متصل بأي خدمة إرسال أو خادم",
          },
          ": لا يتم إرسال أو تخزين أو معالجة أي شيء تُدخلونه هنا، لا من قبلنا ولا من قبل أي طرف ثالث. لا يجمع باقي الموقع أي بيانات أخرى: لا ملفات تعريف ارتباط (كوكيز)، لا أداة لقياس الجمهور، لا متتبع إعلاني.",
        ],
      },
      {
        title: "ما سيتغير عند الإطلاق",
        body: "عندما يتم فعليًا ربط نموذج الاتصال بخدمة إرسال، ستتم معالجة البيانات المُدخلة (الاسم، البريد الإلكتروني، المؤسسة، الرسالة) لغرض وحيد هو الرد على طلبكم، وسيتم الاحتفاظ بها فقط للمدة اللازمة لهذه المعالجة، ولن يتم بيعها أو مشاركتها مع أطراف ثالثة لأغراض تجارية. إذا أضاف الموقع يومًا ما ملفات تعريف ارتباط أو أدوات لقياس الجمهور، سيتم تحديث هذه الصفحة وفقًا لذلك قبل تفعيلها.",
      },
      {
        title: "حقوقكم",
        body: "وفقًا للمبادئ المعمول بها في مجال حماية البيانات الشخصية (ولا سيما مبادئ اللائحة العامة لحماية البيانات RGPD)، سيكون لكم، بمجرد الإطلاق الرسمي للمجموعة، الحق في الوصول إلى بياناتكم وتصحيحها ومحوها والاعتراض عليها. سيتم تفصيل الطرائق الدقيقة لممارسة هذه الحقوق (جهة اتصال مخصصة، مهلة الرد) على هذه الصفحة عند الإطلاق الرسمي.",
      },
      {
        title: "الاستضافة",
        body: "هذا الموقع مستضاف على GitHub Pages (GitHub, Inc.). مثل أي مزود استضافة ويب، يمكن لـ GitHub Pages جمع معلومات تقنية قياسية مرتبطة بطلبات الخادم (عنوان IP، وكيل المستخدم) بشكل مستقل عن هذا الموقع؛ يُرجى الرجوع إلى سياسة خصوصية GitHub لمزيد من التفاصيل.",
      },
      {
        title: "اتصلوا بنا",
        body: [
          "لأي سؤال يتعلق بهذه الصفحة، يُرجى استخدام ",
          { type: "link", to: "/contact", text: "نموذج الاتصال" },
          ".",
        ],
      },
    ],
    updated:
      "آخر تحديث: ديسمبر 2026. ستتطور هذه الصفحة قبل الإطلاق الرسمي للمجموعة.",
  },
};
