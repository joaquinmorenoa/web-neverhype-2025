// NAVIGATION
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});


// SCROLL REVEAL
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".header__content .section__description1", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".header__btns", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".header__image", {
  ...scrollRevealOption,
  origin: "right",
  delay: 1500,
});
ScrollReveal().reveal(".service__card", {
  ...scrollRevealOption,
  interval: 500,
});
ScrollReveal().reveal(".about__image", {
  ...scrollRevealOption,
  origin: "left",
});
ScrollReveal().reveal(".about__content .section__header", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".about__content .section__description", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".about__list li", {
  ...scrollRevealOption,
  interval: 500,
  delay: 1500,
});
ScrollReveal().reveal(".portfolio__list li", {
  ...scrollRevealOption,
  interval: 500,
  delay: 1000,
});


// SWIPER
const swiper = new Swiper(".swiper", {
  loop: true,
  slidesPerView: "auto",
  spaceBetween: 20,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 40,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 50,
    },
  },
});

// MULTI-LANGUAGE FUNCTIONALITY
const translations = {
  es: {
    page_title: "NeverHype | Agencia Digital",
    nav_home: "Home",
    nav_services: "Servicios",
    nav_about: "Nosotros",
    nav_identity: "Identidad",
    nav_testimonials: "Testimonios",
    nav_contact: "Contacto",
    btn_whatsapp_title: "WhatsApp",
    header_title: "Marketing <span>Digital, </span> Desarrollo Web <span></span> e <span> Inteligencia Artificial</span>",
    header_description: "<br>Te ayudamos a crear <b>estrategias de marketing digital y web apps innovadoras</b>, utilizando soluciones de <b>inteligencia artificial</b> y business intelligence para <b>optimizar resultados</b> y brindar una comprensión profunda de tu audiencia.<br><br>Cada nuevo <b>cliente</b> es un nuevo desafío.",
    services_header: "Innovación Digital a Tu Alcance",
    service1_title: "Analítica Web y Social",
    service1_description: "Analizamos datos web y sociales para insights clave. Medimos rendimiento de campañas, optimizamos estrategias y maximizamos tu retorno de inversión permitiéndote tomar decisiones informadas.",
    service2_title: "Marketing Digital",
    service2_description: "Creamos campañas digitales integrales. SEO, SEM, contenidos y redes aumentan tu visibilidad. Atraemos tu público, generamos leads. Construimos relaciones fuertes e impulsamos tus ventas según tus objetivos.",
    service3_title: "Automatizaciones y Agentes con IA",
    service3_description: "Desarrollamos soluciones inteligentes con IA. Automatizamos soporte y personalizamos interacciones con chatbots. Mejoramos eficiencia operativa y garantizamos atención 24/7. Optimizamos recursos.",
    service4_title: "Desarrollo Web a Medida",
    service4_description: "Construimos sitios web y desarrollamos apps a medida. Sitios corporativos, e-commerce robustos y plataformas intuitivas. Diseño responsivo optimizado, apss que intuitivas. Tu presencia online será memorable y efectiva.",
    service5_title: "Business Intelligence",
    service5_description: "<br>Transformamos datos en conocimiento estratégico. Desarrollamos soluciones para recolectar y visualizar a traves de tableros interactivos que identifican tendencias para tomar decisiones de negocio.",
    about_header: "Creamos con visión. Ejecutamos con propósito.",
    about_tagline: "La diferencia entre decir y hacer, está en la estrategia.",
    mission_title: "Lo que nos mueve - Nuestra Misión",
    mission_description: "Impulsar el crecimiento real de marcas y negocios, combinando experiencia, análisis y creatividad aplicada. Hacemos marketing con propósito y estrategia con impacto.",
    vision_title: "Nuestra Visión",
    vision_description: "Aspiramos a consolidarnos como el partner estratégico de referencia para empresas que buscan escalar con inteligencia, profesionalismo y visión de largo plazo.",
    philosophy_title: "Nuestra Filosofía",
    philosophy_description1: "Estrategia clara, ejecución precisa. Valoramos la autenticidad, la escucha activa y la excelencia profesional. Nos guiamos por datos, experiencia y una mirada creativa.<br><br>",
    philosophy_description2: "Cada proyecto es una responsabilidad que asumimos con compromiso.",
    identity_header: "Una marca no se construye improvisando. Se construye con intención, estrategia y visión.",
    identity_description: "Identidad <strong>NeverHype</strong>, nuestro servicio, es el desarrollo integral de marcas: una solución completamente personalizada para cada cliente, pensada para empresas grandes, medianas o chicas, que buscan definir (o redefinir) su identidad, crecer y dejar huella.<br><br>Lanzar, renovar o escalar tu marca: no importa en qué etapa estés, te acompañamos con una propuesta a medida que potencia lo que sos y te lleva a donde querés estar. Estrategia, diseño y presencia real en un solo equipo.",
    experience_years_number: "10+",
    experience_years_text: "Años<br />Experiencia",
    industries_number: "15+",
    industries_text: "Tipos de<br />Industrias",
    identity_strategy_title: "Estrategia",
    identity_strategy_description: "Definimos el rumbo. Analizamos tu negocio, tus objetivos y tu audiencia para crear un plan de acción que tenga impacto real.",
    identity_branding_title: "Identidad & Branding",
    identity_branding_description: "Diseñamos la esencia visual y verbal de tu marca. Naming, logo, paleta, tono de voz y estilo que te diferencien y conecten.",
    identity_digital_presence_title: "Presencia Digital",
    identity_digital_presence_description: "Le damos forma y difusión a tu marca en todas las plataformas. Redes, campañas, pauta, contenido, diseño web y piezas gráficas que comunican con claridad y estilo.",
    testimonials_header: "Testimonios de clientes",
    testimonial1_text: "\"Absolutamente profesional. Trabajó rápido y logró los objetivos del proyecto con muy poca comunicación de ida y vuelta, bastante asombroso. Es como si nos hubiera leído la mente. Se tomó un tiempo extra para guiarnos a través de algunas funciones con las que no estábamos familiarizados para asegurarse de que aprovecháramos al máximo el producto final. ¡Definitivamente lo volveremos a usar y lo recomendamos encarecidamente!\"",
    testimonial1_role: "CEO, red5interactive",
    testimonial2_text: "\"Esta fue la mejor experiencia posible. Muchas gracias. Gran entrega y excelente comunicación (también después del pago final de mi pedido anterior, seguí recibiendo respuestas rápidas y un servicio rápido y de calidad, por cierto, por eso regresé).\"",
    testimonial2_role: "Cofundador y director en LAB Sint-Niklaas",
    testimonial3_text: "\"Nuestra experiencia con Joaquin fue muy positiva, excediendo todas nuestras expectativas. No lo conocíamos y contamos con mucha predisposición de su parte, nos permitió definir y encuadrar nuestro modelo de negocio de manera excelente, y tuvimos un ida y vuelta permanente con él, incluso estando de vacaciones nos respondido preguntas o dudas\"",
    testimonial3_role: "Cofundadores, Helpeando",
    testimonial4_text: "\"Nuestra experiencia con Joaquin fue muy positiva, excediendo todas nuestras expectativas. No lo conocíamos y contamos con mucha predisposición de su parte, nos permitió definir y encuadrar nuestro modelo de negocio de manera excelente, y tuvimos un ida y vuelta permanente con él, incluso estando de vacaciones nos respondido preguntas o dudas\"",
    testimonial4_role: "Marketing Manager, Poesklap Ltd",
    contact_header: "Contáctanos",
    form_name_label: "NOMBRE",
    form_name_placeholder: "Ingresa tu nombre...",
    form_email_label: "EMAIL",
    form_email_placeholder: "Ingresa tu correo electrónico...",
    form_phone_label: "TELÉFONO",
    form_phone_placeholder: "Ingresa tu teléfono...",
    form_question_label: "PREGUNTA",
    form_question_placeholder: "Escribe tu pregunta aquí...",
    form_submit_button: "Enviar Mensaje",
    popup_title: "¡Gracias por tu mensaje!",
    popup_description: "Te respondemos a la brevedad.",
    footer_description: "NeverHype es una agencia de Marketing Digital y Marketing Tech dedicada a dar resultados reales con soluciones innovadoras.",
    footer_follow_us: "Seguinos",
    footer_contact_us: "Contactanos",
    footer_phone: "+598 98 048 662",
    footer_email: "info@neverhype.com",
    footer_address: "Blanes Viale 12, Colonia del Sacramento, Uruguay",
    footer_copyright: "Copyright © 2025 NeverHype. Todos los derechos reservados.",
  },
  en: {
    page_title: "NeverHype | Digital Agency",
    nav_home: "Home",
    nav_services: "Services",
    nav_about: "About",
    nav_identity: "Identity",
    nav_testimonials: "Testimonials",
    nav_contact: "Contact",
    btn_whatsapp_title: "WhatsApp",
    header_title: "Digital <span>Marketing, </span> Web Development <span></span> and <span> Artificial Intelligence</span>",
    header_description: "<br>We help you build <b>digital marketing strategies and innovative web apps</b>, using <b>artificial intelligence</b> and business intelligence solutions to <b>optimize results</b> and gain a deep understanding of your audience.<br><br>Every new <b>client</b> is a new challenge.",
    services_header: "Digital Innovation Within Your Reach",
    service1_title: "Web and Social Analytics",
    service1_description: "We analyze web and social data to uncover key insights. We measure campaign performance, optimize strategies and maximize your return on investment, enabling you to make better-informed decisions. Know your audience.",
    service2_title: "Digital Marketing",
    service2_description: "We create comprehensive digital campaigns. SEO, SEM, content and social networks boost your visibility. We attract your audience and generate leads. We build strong relationships and drive your sales to meet your goals. ",
    service3_title: "<br>Automations and AI Agents",
    service3_description: "<br>We develop intelligent solutions powered by AI. We automate support and personalize interactions with chatbots. We improve operational efficiency and guarantee 24/7 assistance. We optimize your resources.",
    service4_title: "Custom Web Development",
    service4_description: "We build websites and develop fully tailored custom apps. Corporate sites, robust e-commerce and intuitive platforms. Optimized responsive design and user-friendly apps . Your online presence will be memorable and effective.",
    service5_title: "Business Intelligence",
    service5_description: "We transform data into actionable strategic knowledge. We develop solutions to collect and visualize through interactive dashboards that identify key trends and support smarter, data-driven business decisions. We make your data count.",
    about_header: "We create with vision. We execute with purpose.",
    about_tagline: "The difference between saying and doing lies in strategy.",
    mission_title: "What Drives Us - Our Mission",
    mission_description: "To drive the real growth of brands and businesses, combining experience, analysis, and applied creativity. We do marketing with purpose and and strategy with impact.",
    vision_title: "Our Vision",
    vision_description: "We aspire to consolidate ourselves as the strategic reference partner for companies seeking to scale with intelligence, professionalism, and a long-term vision.",
    philosophy_title: "Our Philosophy",
    philosophy_description1: "Clear strategy, precise execution. We value authenticity, active listening, and professional excellence. We are guided by data, experience, and a creative outlook.<br><br>",
    philosophy_description2: "Every project is a responsibility we embrace with commitment.",
    identity_header: "A brand is not built by improvisation. It's built with intent, strategy, and vision.",
    identity_description: "<strong>NeverHype</strong> Identity, our service, is the comprehensive development of brands: a completely customized solution for each client, designed for large, medium, or small companies that seek to define (or redefine) their identity, grow, and leave a mark.<br><br>Launching, renovating, or scaling your brand: no matter what stage you are in, we accompany you with a tailored proposal that enhances who you are and takes you where you want to be. Strategy, design, and real presence in one team.",
    experience_years_number: "10+",
    experience_years_text: "Years<br />Experience",
    industries_number: "15+",
    industries_text: "Types of<br />Industries",
    identity_strategy_title: "Strategy",
    identity_strategy_description: "We define the direction. We analyze your business, your objectives, and your audience to create an actionable plan with real impact.",
    identity_branding_title: "Identity & Branding",
    identity_branding_description: "We design the visual and verbal essence of your brand. Naming, logo, palette, tone of voice, and style that differentiate you and connect.",
    identity_digital_presence_title: "Digital Presence",
    identity_digital_presence_description: "We shape and promote your brand across all platforms. Social media, campaigns, advertising, content, web design, and graphic pieces that communicate with clarity and style.",
    testimonials_header: "Client Testimonials",
    testimonial1_text: "\"Absolute professional. Worked fast and achieved project goals with very little back and forth communication, quite amazing. It's like he read our minds. Took extra time to walk us through some functions we weren't familiar with to make sure we got the most out of the end product. Will definitely use again and highly recommend!\"",
    testimonial1_role: "CEO, red5interactive",
    testimonial2_text: "\"This was the best experience possible. Thank you so much. Great delivery and excellent communication (also after final payment of my previous order, I still kept getting quick replies and fast, quality service, this is why I came back by the way).\"",
    testimonial2_role: "Co-founder & Director at LAB Sint-Niklaas",
    testimonial3_text: "\"Our experience with Joaquin was very positive, exceeding all our expectations. We didn't know him, but he was very welcoming. He allowed us to define and fine-tune our business model in an excellent way. We had a constant exchange with him. He even answered our questions and concerns while we were on vacation.\"",
    testimonial3_role: "Co-founders, Helpeando",
    testimonial4_text: "\"Working with Joaquín from NeverHype has been an excellent experience. His professionalism, creativity, and strategic approach helped us improve our digital presence and optimize our results. He is always attentive to detail and seeks innovative solutions tailored to our needs.\"",
    testimonial4_role: "Marketing Manager, Poesklap Ltd",
    contact_header: "Contact Us",
    form_name_label: "NAME",
    form_name_placeholder: "Enter your name...",
    form_email_label: "EMAIL",
    form_email_placeholder: "Enter your email...",
    form_phone_label: "PHONE",
    form_phone_placeholder: "Enter your phone...",
    form_question_label: "QUESTION",
    form_question_placeholder: "Write your question here...",
    form_submit_button: "Send Message",
    popup_title: "Thank you for your message!",
    popup_description: "We will respond shortly.",
    footer_description: "NeverHype is a Digital Marketing and Marketing Tech agency dedicated to delivering real results with innovative solutions.",
    footer_follow_us: "Follow Us",
    footer_contact_us: "Contact Us",
    footer_phone: "+598 98 048 662",
    footer_email: "info@neverhype.com",
    footer_address: "Blanes Viale 12, Colonia del Sacramento, Uruguay",
    footer_copyright: "Copyright © 2025 NeverHype. All rights reserved.",
  },
  pt: {
    page_title: "NeverHype | Agência Digital",
    nav_home: "Início",
    nav_services: "Serviços",
    nav_about: "Sobre",
    nav_identity: "Identidade",
    nav_testimonials: "Depoimentos",
    nav_contact: "Contato",
    btn_whatsapp_title: "WhatsApp",
    header_title: "Marketing <span>Digital, </span> Desenvolvimento Web <span></span> e <span> Inteligência Artificial</span>",
    header_description: "<br>Ajudamos você a criar <b>estratégias de marketing digital e web apps inovadoras</b>, utilizando soluções de <b>inteligência artificial</b> e business intelligence para <b>otimizar resultados</b> e oferecer uma compreensão profunda do seu público.<br><br>Cada novo <b>cliente</b> é um novo desafio.",
    services_header: "Inovação Digital ao Seu Alcance",
    service1_title: "Análise Web e Social",
    service1_description: "Analisamos dados web e sociais para descobrir insights essenciais. Medimos o desempenho de campanhas, otimizamos estratégias e maximizamos seu retorno sobre investimento para tomar decisões mais informadas. Conheça seu público.",
    service2_title: "Marketing Digital<br>",
    service2_description: "Criamos campanhas digitais completas. SEO, SEM, conteúdos e redes sociais aumentam sua visibilidade. Atraímos seu público e geramos leads. Construímos relações sólidas e impulsionamos suas vendas conforme seus objetivos. Melhor marketing, mais vendas.",
    service3_title: "<br> Automações e Agentes com IA <br>",
    service3_description: "<br> Desenvolvemos soluções inteligentes com IA. Automatizamos suporte e personalizamos interações com chatbots. Melhoramos a eficiência operacional e garantimos atendimento 24/7. Otimizamos seus recursos.",
    service4_title: "Desenvolvimento Web Personalizado",
    service4_description: "Construímos sites e desenvolvemos apps totalmente personalizados. Sites corporativos, e-commerce robusto e plataformas intuitivas. Design responsivo otimizado e apps amigáveis. Sua presença online será memorável e muito eficaz. Sites e aplicativos que funcionam.",
    service5_title: "Business Intelligence",
    service5_description: "Transformamos dados em conhecimento estratégico e acionável. Desenvolvemos soluções para coletar e visualizar por meio de painéis interativos que identificam tendências para tomar decisões de negócio. Seus dados fazem a diferença.",    about_header: "Criamos com visão. Executamos com propósito.",
    about_tagline: "A diferença entre dizer e fazer está na estratégia.",
    mission_title: "O que nos move - Nossa Missão",
    mission_description: "Impulsionar o crescimento real de marcas e negócios, combinando experiência, análise e criatividade aplicada. Fazemos marketing com propósito e estratégia com impacto.",
    vision_title: "Nossa Visão",
    vision_description: "Aspiramos a nos consolidar como o parceiro estratégico de referência para empresas que buscam escalar com inteligência, profissionalismo e visão de longo prazo.",
    philosophy_title: "Nossa Filosofia",
    philosophy_description1: "Estratégia clara, execução precisa. Valorizamos a autenticidade, a escuta ativa e a excelência profissional. Somos guiados por dados, experiência e um olhar criativo.<br><br>",
    philosophy_description2: "Cada projeto é uma responsabilidade que assumimos com comprometimento.",
    identity_header: "Uma marca não se constrói improvisando. Constrói-se com intenção, estratégia e visão.",
    identity_description: "Identidade <strong>NeverHype</strong>, nosso serviço, é o desenvolvimento integral de marcas: uma solução completamente personalizada para cada cliente, pensada para empresas grandes, médias ou pequenas, que buscam definir (ou redefinir) sua identidade, crescer e deixar sua marca.<br><br>Lançar, renovar ou escalar sua marca: não importa em que fase você esteja, acompanhamos você com uma proposta sob medida que potencializa quem você é e te leva onde você quer chegar. Estratégia, design e presença real em uma única equipe.",
    experience_years_number: "10+",
    experience_years_text: "Anos<br />Experiência",
    industries_number: "15+",
    industries_text: "Tipos de<br />Indústrias",
    identity_strategy_title: "Estratégia",
    identity_strategy_description: "Definimos a direção. Analisamos seu negócio, seus objetivos e seu público para criar um plano de ação com impacto real.",
    identity_branding_title: "Identidade & Branding",
    identity_branding_description: "Projetamos a essência visual e verbal da sua marca. Naming, logotipo, paleta, tom de voz e estilo que a diferenciam e conectam.",
    identity_digital_presence_title: "Presença Digital",
    identity_digital_presence_description: "Damos forma e difundimos sua marca em todas as plataformas. Redes sociais, campanhas, publicidade, conteúdo, web design e peças gráficas que comunicam com clareza e estilo.",
    testimonials_header: "Depoimentos de Clientes",
    testimonial1_text: "\"Absolutamente profissional. Worked fast and achieved project goals with very little back and forth communication, quite amazing. It's like he read our minds. Took extra time to walk us through some functions we weren't familiar with to make sure we got the most out of the end product. Will definitely use again and highly recommend!\"",
    testimonial1_role: "CEO, red5interactive",
    testimonial2_text: "\"Esta foi a melhor experiência possível. Muito obrigado. Ótima entrega e excelente comunicação (mesmo após o pagamento final do meu pedido anterior, continuei recebendo respostas rápidas e um serviço rápido e de qualidade, por isso voltei, a propósito).\"",
    testimonial2_role: "Cofundador e Diretor na LAB Sint-Niklaas",
    testimonial3_text: "\"Nossa experiência com o Joaquin foi muito positiva, superando todas as nossas expectativas. Não o conhecíamos, mas ele foi muito acolhedor. Ele nos permitiu definir e refinar nosso modelo de negócios de forma excelente. Tivemos uma troca constante com ele. Ele até respondeu às nossas perguntas e preocupações durante as férias.\"",
    testimonial3_role: "Cofundadores, Helpeando",
    testimonial4_text: "\"Trabalhar com Joaquín, da NeverHype, foi uma experiência excelente. Seu profissionalismo, criatividade e abordagem estratégica nos ajudaram a melhorar nossa presença digital e otimizar nossos resultados. Ele está sempre atento aos detalhes e busca soluções inovadoras adaptadas às nossas necessidades.\"",
    testimonial4_role: "Marketing Manager, Poesklap Ltd",
    contact_header: "Fale Conosco",
    form_name_label: "NOME",
    form_name_placeholder: "Digite seu nome...",
    form_email_label: "EMAIL",
    form_email_placeholder: "Digite seu e-mail...",
    form_phone_label: "TELEFONE",
    form_phone_placeholder: "Digite seu telefone...",
    form_question_label: "PERGUNTA",
    form_question_placeholder: "Escreva sua pergunta aqui...",
    form_submit_button: "Enviar Mensagem",
    popup_title: "Obrigado pela sua mensagem!",
    popup_description: "Responderemos em breve.",
    footer_description: "NeverHype é uma agência de Marketing Digital e Marketing Tech dedicada a entregar resultados reais com soluções inovadoras.",
    footer_follow_us: "Siga-nos",
    footer_contact_us: "Fale Conosco",
    footer_phone: "+598 98 048 662",
    footer_email: "info@neverhype.com",
    footer_address: "Blanes Viale 12, Colonia del Sacramento, Uruguai",
    footer_copyright: "Copyright © 2025 NeverHype. Todos os direitos reservados.",
  },
};


// Function to apply translations
const applyTranslations = (lang) => {
  const elements = document.querySelectorAll("[data-key]");
  elements.forEach((element) => {
    const key = element.getAttribute("data-key");
    if (translations[lang][key]) {
      // For elements with HTML content (like span for WhatsApp text)
      if (element.tagName === "SPAN" || element.tagName === "H1" || element.tagName === "P" || element.tagName === "H3" || element.tagName === "BUTTON") {
        element.innerHTML = translations[lang][key];
      } else if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
        element.setAttribute("placeholder", translations[lang][key]);
      } else if (element.tagName === "TITLE") {
        document.title = translations[lang][key];
      }
       else {
        element.textContent = translations[lang][key];
      }
    }
  });
};

// Language selector event listeners
document.addEventListener("DOMContentLoaded", () => {
  // Set default language from localStorage or to 'es'
  const savedLang = localStorage.getItem("selectedLanguage") || "es";
  applyTranslations(savedLang);
  
  // Highlight the active flag
  document.querySelectorAll(".flag-icon").forEach(flag => {
    if (flag.getAttribute("data-lang") === savedLang) {
      flag.classList.add("active-flag");
    } else {
      flag.classList.remove("active-flag");
    }
  });

  document.querySelectorAll(".flag-icon").forEach((flag) => {
    flag.addEventListener("click", () => {
      const lang = flag.getAttribute("data-lang");
      localStorage.setItem("selectedLanguage", lang); // Save selected language
      applyTranslations(lang);

      // Remove active class from all flags and add to the clicked one
      document.querySelectorAll(".flag-icon").forEach(f => f.classList.remove("active-flag"));
      flag.classList.add("active-flag");
    });
  });

  // Highlight active flag on page load
  const initialLang = localStorage.getItem("selectedLanguage") || "es";
  const activeFlag = document.querySelector(`.flag-icon[data-lang="${initialLang}"]`);
  if (activeFlag) {
    activeFlag.classList.add("active-flag");
  }
});


// Contact form submission and popup
const contactForm = document.getElementById('contactForm');
const thankYouPopup = document.getElementById('thankYouPopup');
const closePopupBtn = document.querySelector('.popup-overlay .close-btn');

contactForm.addEventListener('submit', async function(event) {
    event.preventDefault(); // Prevent default form submission

    const form = event.target;
    const formData = new FormData(form);

    try {
        const response = await fetch(form.action, {
            method: form.method,
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            thankYouPopup.style.display = 'flex'; // Show the pop-up
            form.reset(); // Clear the form
        } else {
            // Handle server errors or invalid responses
            alert('Hubo un problema al enviar tu mensaje. Por favor, inténtalo de nuevo más tarde.');
        }
    } catch (error) {
        // Handle network errors
        console.error('Error:', error);
        alert('Hubo un error de conexión. Por favor, revisa tu conexión a internet e inténtalo de nuevo.');
    }
});

// Close pop-up when close button is clicked
closePopupBtn.addEventListener('click', () => {
    thankYouPopup.style.display = 'none';
});

// Close pop-up when clicking outside the content
thankYouPopup.addEventListener('click', (event) => {
    if (event.target === thankYouPopup) {
        thankYouPopup.style.display = 'none';
    }
});