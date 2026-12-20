// Contenu traduit de la page Contact. Les composants (ContactInfo,
// ContactForm) reçoivent ce contenu en props depuis Contact.jsx — aucun
// texte en dur dans les composants. Voir front/src/i18n/README.md pour la
// convention.
//
// Note sur `form.confirmation.greeting` : contient un marqueur "{name}" que
// ContactForm.jsx remplace par le nom saisi par l'utilisateur (ou par
// `form.confirmation.fallbackName` si le champ est vide) — seule valeur de
// ce fichier qui est interpolée dynamiquement plutôt qu'affichée telle quelle.
export const CONTACT_CONTENT = {
  fr: {
    intro: {
      eyebrow: "Contact",
      title: "Nous contacter",
      text:
        "Uzima Capital Holdings est un groupe d'investissement panafricain en phase d'installation institutionnelle. Avant notre lancement officiel, cette page permet d'entrer en relation avec le groupe — nous traitons chaque message avec la même rigueur que celle qui guide notre déploiement.",
    },
    info: {
      eyebrow: "Siège",
      city: "Abidjan, Côte d'Ivoire",
      status: "Siège en cours d'installation.",
      note:
        "L'adresse et les coordonnées complètes seront publiées au lancement officiel du groupe. En attendant, utilisez le formulaire ci-contre pour nous contacter.",
      channels: [
        {
          label: "Investisseurs",
          text:
            "Demandes relatives aux opportunités d'investissement et aux relations avec les partenaires financiers du groupe.",
        },
        {
          label: "Partenariats",
          text:
            "Propositions de collaboration institutionnelle, publique ou privée, en lien avec nos activités de déploiement.",
        },
        {
          label: "Presse",
          text: "Demandes de presse et de communication institutionnelle.",
        },
      ],
    },
    form: {
      fields: {
        name: "Nom",
        email: "Email",
        organisation: "Organisation",
        message: "Message",
      },
      submit: "Envoyer le message",
      disclaimer:
        "Formulaire non relié à une messagerie active — réponse via les canaux officiels communiqués au lancement.",
      confirmation: {
        title: "Message bien reçu",
        greeting: "Merci, {name}.",
        text:
          "Votre message a été enregistré. Le formulaire n'est pas encore relié à une messagerie active : en phase de pré-lancement, notre équipe vous répondra via les canaux communiqués ultérieurement.",
        fallbackName: "cher contact",
        resend: "Envoyer un autre message",
      },
    },
  },
  en: {
    intro: {
      eyebrow: "Contact",
      title: "Get in touch",
      text:
        "Uzima Capital Holdings is a pan-African investment group currently undergoing institutional set-up. Ahead of our official launch, this page allows you to get in touch with the group — we treat every message with the same rigor that guides our deployment.",
    },
    info: {
      eyebrow: "Head office",
      city: "Abidjan, Côte d'Ivoire",
      status: "Head office currently being established.",
      note:
        "The full address and contact details will be published at the group's official launch. In the meantime, use the form opposite to get in touch with us.",
      channels: [
        {
          label: "Investors",
          text:
            "Inquiries relating to investment opportunities and relationships with the group's financial partners.",
        },
        {
          label: "Partnerships",
          text:
            "Proposals for institutional collaboration, public or private, related to our deployment activities.",
        },
        {
          label: "Press",
          text: "Press inquiries and institutional communications.",
        },
      ],
    },
    form: {
      fields: {
        name: "Name",
        email: "Email",
        organisation: "Organization",
        message: "Message",
      },
      submit: "Send message",
      disclaimer:
        "This form is not connected to an active mailbox — we will respond via the official channels announced at launch.",
      confirmation: {
        title: "Message received",
        greeting: "Thank you, {name}.",
        text:
          "Your message has been recorded. The form is not yet connected to an active mailbox: during this pre-launch phase, our team will respond to you via channels to be announced later.",
        fallbackName: "valued contact",
        resend: "Send another message",
      },
    },
  },
  es: {
    intro: {
      eyebrow: "Contacto",
      title: "Contáctenos",
      text:
        "Uzima Capital Holdings es un grupo de inversión panafricano en fase de instalación institucional. Antes de nuestro lanzamiento oficial, esta página permite ponerse en contacto con el grupo: tratamos cada mensaje con el mismo rigor que guía nuestro despliegue.",
    },
    info: {
      eyebrow: "Sede",
      city: "Abiyán, Costa de Marfil",
      status: "Sede en fase de instalación.",
      note:
        "La dirección y los datos de contacto completos se publicarán en el lanzamiento oficial del grupo. Mientras tanto, utilice el formulario contiguo para contactarnos.",
      channels: [
        {
          label: "Inversores",
          text:
            "Solicitudes relacionadas con las oportunidades de inversión y las relaciones con los socios financieros del grupo.",
        },
        {
          label: "Alianzas",
          text:
            "Propuestas de colaboración institucional, pública o privada, relacionadas con nuestras actividades de despliegue.",
        },
        {
          label: "Prensa",
          text: "Solicitudes de prensa y comunicación institucional.",
        },
      ],
    },
    form: {
      fields: {
        name: "Nombre",
        email: "Correo electrónico",
        organisation: "Organización",
        message: "Mensaje",
      },
      submit: "Enviar mensaje",
      disclaimer:
        "Formulario no conectado a una mensajería activa: responderemos a través de los canales oficiales anunciados en el lanzamiento.",
      confirmation: {
        title: "Mensaje recibido",
        greeting: "Gracias, {name}.",
        text:
          "Su mensaje ha sido registrado. El formulario aún no está conectado a una mensajería activa: en esta fase previa al lanzamiento, nuestro equipo le responderá a través de los canales que se comunicarán posteriormente.",
        fallbackName: "estimado contacto",
        resend: "Enviar otro mensaje",
      },
    },
  },
  pt: {
    intro: {
      eyebrow: "Contato",
      title: "Fale conosco",
      text:
        "A Uzima Capital Holdings é um grupo de investimento pan-africano em fase de instalação institucional. Antes do nosso lançamento oficial, esta página permite entrar em contato com o grupo — tratamos cada mensagem com o mesmo rigor que orienta nossa implantação.",
    },
    info: {
      eyebrow: "Sede",
      city: "Abidjã, Costa do Marfim",
      status: "Sede em fase de instalação.",
      note:
        "O endereço e os dados de contato completos serão publicados no lançamento oficial do grupo. Enquanto isso, utilize o formulário ao lado para entrar em contato conosco.",
      channels: [
        {
          label: "Investidores",
          text:
            "Solicitações relacionadas a oportunidades de investimento e relações com os parceiros financeiros do grupo.",
        },
        {
          label: "Parcerias",
          text:
            "Propostas de colaboração institucional, pública ou privada, relacionadas às nossas atividades de implantação.",
        },
        {
          label: "Imprensa",
          text: "Solicitações de imprensa e comunicação institucional.",
        },
      ],
    },
    form: {
      fields: {
        name: "Nome",
        email: "E-mail",
        organisation: "Organização",
        message: "Mensagem",
      },
      submit: "Enviar mensagem",
      disclaimer:
        "Formulário não conectado a uma mensageria ativa — resposta pelos canais oficiais a serem comunicados no lançamento.",
      confirmation: {
        title: "Mensagem recebida",
        greeting: "Obrigado, {name}.",
        text:
          "Sua mensagem foi registrada. O formulário ainda não está conectado a uma mensageria ativa: nesta fase de pré-lançamento, nossa equipe responderá por meio dos canais comunicados posteriormente.",
        fallbackName: "prezado contato",
        resend: "Enviar outra mensagem",
      },
    },
  },
  ar: {
    intro: {
      eyebrow: "اتصل بنا",
      title: "تواصل معنا",
      text:
        "مجموعة Uzima Capital Holdings هي مجموعة استثمارية لعموم أفريقيا في مرحلة التأسيس المؤسسي. قبل إطلاقنا الرسمي، تتيح هذه الصفحة التواصل مع المجموعة — ونتعامل مع كل رسالة بنفس الصرامة التي توجّه عملية انتشارنا.",
    },
    info: {
      eyebrow: "المقر الرئيسي",
      city: "أبيدجان، ساحل العاج",
      status: "المقر الرئيسي قيد التأسيس.",
      note:
        "سيتم نشر العنوان الكامل وبيانات الاتصال عند الإطلاق الرسمي للمجموعة. في غضون ذلك، يُرجى استخدام النموذج المقابل للتواصل معنا.",
      channels: [
        {
          label: "المستثمرون",
          text:
            "استفسارات متعلقة بفرص الاستثمار والعلاقات مع الشركاء الماليين للمجموعة.",
        },
        {
          label: "الشراكات",
          text:
            "مقترحات التعاون المؤسسي، العام أو الخاص، المرتبطة بأنشطة انتشارنا.",
        },
        {
          label: "الصحافة",
          text: "استفسارات صحفية واتصال مؤسسي.",
        },
      ],
    },
    form: {
      fields: {
        name: "الاسم",
        email: "البريد الإلكتروني",
        organisation: "المؤسسة",
        message: "الرسالة",
      },
      submit: "إرسال الرسالة",
      disclaimer:
        "هذا النموذج غير متصل ببريد إلكتروني نشط — سيتم الرد عبر القنوات الرسمية التي سيُعلن عنها عند الإطلاق.",
      confirmation: {
        title: "تم استلام الرسالة",
        greeting: "شكرًا لك، {name}.",
        text:
          "تم تسجيل رسالتك. النموذج غير متصل بعد ببريد إلكتروني نشط: خلال هذه المرحلة السابقة للإطلاق، سيتواصل معك فريقنا عبر القنوات التي سيُعلن عنها لاحقًا.",
        fallbackName: "عزيزنا",
        resend: "إرسال رسالة أخرى",
      },
    },
  },
};
