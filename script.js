// 1. BASES DE DONNÉES LOCALES (SPA DYNAMIQUE)

const aproposDetailsData = {
    detail_mission: {
        title: "Notre Mission & Nos Objectifs",
        color: "#007bff",
        image: "image/hospital_banner.jpg",
        description: "Placer le patient au cœur de nos préoccupations à travers des engagements forts et une éthique médicale stricte.",
        subtitle: "Nos différents aspects :",
        items: [
            { texte: "Qualité des soins et sécurité des patients", pageKey: "aspect_qualite_soins" },
            { texte: "Accessibilité des traitements pour tous", pageKey: "aspect_accessibilite" },
            { texte: "Accompagnement psychologique et humain", pageKey: "aspect_accompagnement" },
            { texte: "Éthique et transparence médicale", pageKey: "aspect_ethique" }
        ]
    },
    detail_equipe: {
        title: "Notre Équipe Médicale",
        color: "#28a745",
        image: "image/equipe_interior.jpg",
        description: "Une équipe pluridisciplinaire unie pour votre santé.",
        subtitle: "Compositions et compétences :",
        items: [
            { texte: "Médecins spécialistes et Professeurs agrégés", pageKey: "equipe_medecins" },
            { texte: "Infirmiers et personnels soignants certifiés", pageKey: "equipe_infirmiers" },
            { texte: "Formation médicale continue aux nouvelles technologies", pageKey: "equipe_formations" },
            { texte: "Permanence et garde des praticiens hospitaliers", pageKey: "equipe_gardes" }
        ]
    },
    detail_equipements: {
        title: "Nos Équipements Modernes",
        color: "#17a2b8",
        image: "image/accueil_hospital.jpg",
        description: "Un plateau technique à la pointe de la technologie pour assurer des diagnostics fiables.",
        subtitle: "Aperçu du plateau technique :",
        items: [
            { texte: "Imagerie médicale (Scanner, Échographie 4D)", pageKey: "equipement_imagerie" },
            { texte: "Laboratoire d'analyses automatisé haute cadence", pageKey: "equipement_labo" },
            { texte: "Blocs opératoires avec systèmes de monitorage avancés", pageKey: "equipement_blocs" },
            { texte: "Unités de soins intensifs connectées", pageKey: "equipement_soins_intensifs" }
        ]
    }
};

const servicesDetailsData = {
    service_consultation: {
        title: "Service de Consultation",
        image: "image/consultation_banner.jpg",
        description: "Le service de consultation de l'Hôpital Communautaire de Bangui est le premier point d'accès aux soins. Nous proposons une prise en charge complète, allant de la médecine générale préventive aux rendez-vous hautement spécialisés.",
        sections: [
            {
                titre: "Médecine Générale & Pédiatrie",
                items: ["Consultations de routine et bilans de santé", "Suivi pédiatrique et vaccinations", "Gestion et suivi des maladies chroniques", "Orientation vers les médecins spécialistes"]
            },
            {
                titre: "Spécialités Médicales",
                items: ["Gynécologie & Obstétrique : Suivi de grossesse", "Cardiologie : Santé cardiaque et examens", "Dermatologie : Soins de la peau et allergies", "Ophtalmologie : Examens de la vue"]
            }
        ]
    },
    service_urgence: {
        title: "Service d'Urgence",
        image: "image/urgence_banner.jpg",
        description: "Notre service d'urgence est opérationnel 24h/24 et 7j/7 pour accueillir les patients nécessitant des soins critiques immédiats avec une équipe de garde permanente.",
        sections: [
            {
                titre: "Prise en charge immédiate",
                items: ["Traumatologie et accidents", "Urgences médicales et chirurgicales", "Soins intensifs de première ligne"]
            }
        ]
    },
    service_laboratoire: {
        title: "Service de Laboratoire",
        image: "image/laboratoire_banner.jpg",
        description: "Analyses médicales, biochimiques et imagerie médicale de haute précision pour assurer des diagnostics fiables et rapides.",
        sections: [
            {
                titre: "Examens disponibles",
                items: ["Analyses de sang complètes", "Examens bactériologiques", "Analyses biochimiques avancées"]
            }
        ]
    },
    service_ambulance: {
        title: "Service d'Ambulance",
        image: "image/consultation_banner.jpg",
        description: "Service de transport médicalisé d'urgence rapide et équipé pour les interventions critiques.",
        sections: [
            {
                titre: "Flotte mobile",
                items: ["Ambulances de réanimation", "Transferts inter-hospitaliers", "Assistance médicale d'urgence"]
            }
        ]
    },
    service_chirurgie: {
        title: "Service de Chirurgie",
        image: "image/chirurgie_banner.jpg",
        description: "Blocs opératoires modernes avec systèmes de monitorage avancés pour des interventions sécurisées.",
        sections: [
            {
                titre: "Spécialités chirurgicales",
                items: ["Chirurgie générale", "Chirurgie viscérale", "Interventions programmées et d'urgence"]
            }
        ]
    },
    service_maternite: {
        title: "Service de Maternité",
        image: "image/maternite_banner.jpg",
        description: "Accompagnement complet pour les futures mamans et les nouveau-nés dans un environnement serein.",
        sections: [
            {
                titre: "Pôle Mère-Enfant",
                items: ["Suivi de grossesse et échographies", "Accouchements sécurisés", "Soins néonatals"]
            }
        ]
    }
};

const medecinsData = [
    { nom: "Dr. Jean-Pierre Mandaba", specialite: "Cardiologue / Chef de Clinique", image: "image/doc1.jpg" },
    { nom: "Dr. Florence Ngouanza", specialite: "Pédiatre / Soins Néonataux", image: "image/doc2.jpg" },
    { nom: "Prof. Michel Zokoué", specialite: "Chirurgien Viscéral & Orthopédique", image: "image/doc3.jpg" }
];

// 2. TEMPLATES DES PAGES PRINCIPALES

const templatesPages = {
    accueil: () => `
        <section class="hero fade-in">
            <div class="hero-slideshow">
                <div class="slide active" style="background-image: linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url('image/mission_banner.jpg');"></div>
                <div class="slide" style="background-image: linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url('image/hospital_banner.jpg');"></div>
                <div class="slide" style="background-image: linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url('image/consultation_banner.jpg');"></div>
            </div>

            <div class="hero-text">
                <h1>Bienvenue à l'Hôpital Communautaire de Bangui</h1>
                <p>Notre structure hospitalière moderne vous offre une prise en charge complète avec des technologies de pointe et une bienveillance humaine au quotidien.</p>
                <a href="#" data-page="contact" class="btn-rdv">Prendre un rendez-vous</a>
            </div>
        </section>
    `,

    apropos: () => `
        <section class="about fade-in container">
            <h2>À Propos de Notre Établissement</h2>

            <div class="about-banner-container" style="width: 100%; max-width: 1000px; margin: 0 auto 25px auto;">
                <img src="image/hospital_banner.jpg" alt="Présentation de l'Hôpital" style="width: 100%; height: 300px; object-fit: cover; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);">
            </div>

            <p style="margin-bottom:30px; line-height:1.6;">L'Hôpital Moderne est une institution de référence dédiée à l'excellence médicale. Notre mission principale est d'offrir des soins d'une qualité internationale accessibles à tous, avec pour objectif constant le bien-être et la guérison rapide de nos patients.</p>

            <div class="grid-container">
                <div class="card" data-page="detail_mission">
                    <i class="fa-solid fa-bullseye"></i>
                    <h3>Mission & Objectifs</h3>
                    <p>Garantir une médecine d'excellence et un accompagnement humain irréprochable.</p>
                </div>
                <div class="card" data-page="detail_equipe">
                    <i class="fa-solid fa-user-doctor"></i>
                    <h3>Équipe Médicale</h3>
                    <p>Des professeurs et praticiens chevronnés, formés aux dernières pratiques mondiales.</p>
                </div>
                <div class="card" data-page="detail_equipements">
                    <i class="fa-solid fa-microscope"></i>
                    <h3>Équipements Modernes</h3>
                    <p>Un plateau technique de dernière génération pour des diagnostics ultra-précis.</p>
                </div>
            </div>
        </section>
    `,

    services: () => `
        <section class="services fade-in container">
            <h2>Nos Services Médicaux</h2>
            <div class="grid-container">
                <div class="card" data-page="service_consultation">
                    <i class="fa-solid fa-stethoscope"></i>
                    <h3>Consultation</h3>
                    <p>Consultations générales et spécialisées sur rendez-vous.</p>
                </div>
                <div class="card" data-page="service_urgence">
                    <i class="fa-solid fa-truck-medical"></i>
                    <h3>Urgence</h3>
                    <p>Service d'urgence opérationnel 24h/24, 7j/7.</p>
                </div>
                <div class="card" data-page="service_laboratoire">
                    <i class="fa-solid fa-flask-vial"></i>
                    <h3>Laboratoire</h3>
                    <p>Analyses médicales, biochimiques et imagerie médicale de haute précision.</p>
                </div>
                <div class="card" data-page="service_ambulance">
                    <i class="fa-solid fa-ambulance"></i>
                    <h3>Ambulance</h3>
                    <p>Service de transport médicalisé d'urgence rapide et équipé.</p>
                </div>
                <div class="card" data-page="service_chirurgie">
                    <i class="fa-solid fa-bed-pulse"></i>
                    <h3>Chirurgie</h3>
                    <p>Blocs opératoires modernes pour des interventions sécurisées.</p>
                </div>
                <div class="card" data-page="service_maternite">
                    <i class="fa-solid fa-baby-carriage"></i>
                    <h3>Maternité</h3>
                    <p>Accompagnement complet pour les futures mamans et les nouveau-nés.</p>
                </div>
            </div>
        </section>
    `,

    medecins: () => `
        <section class="medecins fade-in container">
            <h2>Nos Médecins Spécialistes</h2>
            <div class="grid-container">
                ${medecinsData.map(doc => `
                    <div class="doc-card">
                        <img src="${doc.image}" alt="${doc.nom}">
                        <h3>${doc.nom}</h3>
                        <p>${doc.specialite}</p>
                    </div>
                `).join('')}
            </div>
        </section>
    `,

    galerie: () => `
        <section class="galerie-section fade-in">
            <h2>Découvrez notre établissement</h2>
            <div class="galerie-grid">
                <div class="photo"><img src="image/galerie.jpg" alt="Hôpital"></div>
                <div class="photo"><img src="image/consultation_banner.jpg" alt="Consultation"></div>
                <div class="photo"><img src="image/laboratoire_banner.jpg" alt="Équipe"></div>
                <div class="photo"><img src="image/acceuil.jpg" alt="Hôpital"></div>
                <div class="photo"><img src="image/mission_banner.jpg" alt="Consultation"></div>
                <div class="photo"><img src="image/laboratoire_banner.jpg" alt="Équipe"></div>
            </div>
        </section>
    `,

    contact: () => `
        <section class="contact fade-in" style="background: #ffffff; width: 100%;">
            <div class="contact-hero" style="background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('image/mission_banner.jpg'); background-size: cover; background-position: center; height: 220px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: white; text-align: center; width: 100%;">
                <h2 style="font-size: 2.5rem; font-weight: bold; margin-bottom: 10px; color: #fff; border:none;">Nous Contacter</h2>
                <div style="background: rgba(0, 0, 0, 0.6); padding: 8px 16px; border-radius: 4px; font-size: 0.9rem;">
                    <a href="#" data-page="accueil" style="color: #3498db; text-decoration: none; font-weight: bold;">ACCUEIL</a>
                      <span style="color: #fff;">></span>  
                    <span style="color: #fff;">CONTACT</span>
                </div>
            </div>

            <div class="container" style="max-width: 1200px; padding: 40px 20px; display: flex; gap: 30px; flex-wrap: wrap; align-items: stretch;">
                <div class="emergency-box" style="
                    flex: 1;
                    min-width: 320px;
                    background: #fff;
                    border: 2px dashed #d9534f;
                    border-radius: 8px;
                    padding: 30px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    box-shadow: 0 4px 12px rgba(217, 83, 79, 0.1);
                ">
                    <i class="fa-solid fa-phone-flip" style="color: #d9534f; font-size: 2.5rem; margin-bottom: 15px;"></i>
                    <h3 style="color: #1a2e40; margin-bottom: 10px; font-size: 1.6rem;">Une Urgence Médicale ?</h3>
                    <p style="color: #555; margin-bottom: 25px; font-size: 1rem; line-height: 1.5;">
                        Nos équipes de garde et nos services d'ambulance sont opérationnels 24h/24 et 7j/7 pour vous prendre en charge sans délai.
                    </p>
                    <a href="tel:+23672489059" style="
                        display: inline-flex;
                        align-items: center;
                        gap: 10px;
                        background: #d9534f;
                        color: white;
                        text-decoration: none;
                        font-size: 1.25rem;
                        font-weight: bold;
                        padding: 12px 25px;
                        border-radius: 30px;
                        transition: background 0.2s, transform 0.2s;
                        box-shadow: 0 4px 10px rgba(217, 83, 79, 0.3);
                    ">
                        <i class="fa-solid fa-truck-medical"></i> Appeler le +236 72 48 90 59
                    </a>
                </div>

                <div class="contact-container" style="flex: 1; min-width: 320px; background: #1a2e40; padding: 30px; border-radius: 8px; display: flex; flex-direction: column; justify-content: center;">
                    <div id="form-alert" class="alert"></div>
                    <form id="contact-form" style="margin: 0; padding: 0;">
                        <div class="form-group" style="text-align: left; margin-bottom: 15px;">
                            <label style="color: #fff; font-weight: 500;">Nom Complet</label>
                            <input type="text" id="nom" required placeholder="Ex: Jean Dupont">
                        </div>
                        <div class="form-group" style="text-align: left; margin-bottom: 15px;">
                            <label style="color: #fff; font-weight: 500;">Adresse Email</label>
                            <input type="email" id="email" required placeholder="Ex: jean.dupont@email.com">
                        </div>
                        <div class="form-group" style="text-align: left; margin-bottom: 20px;">
                            <label style="color: #fff; font-weight: 500;">Votre Message / Motif</label>
                            <textarea id="message" required placeholder="Décrivez votre besoin de consultation..." style="min-height: 110px;"></textarea>
                        </div>
                        <button type="submit" class="btn-rdv" style="width: 100%; border-radius: 4px;">Envoyer la demande</button>
                    </form>
                </div>
            </div>
        </section>
    `
};

// 3. FONCTIONS DE RENDU DES DÉTAILS

function genererDetailAproposHTML(idCard) {
    const data = aproposDetailsData[idCard];
    if (!data) return `<p style="padding:40px; text-align:center;">Détails indisponibles.</p>`;
    return `
        <section class="services-detail-section fade-in container">
            <div style="margin-bottom: 30px;">
                <a href="#" data-page="apropos" class="back-link"><i class="fa-solid fa-arrow-left"></i> Retour à À Propos</a>
            </div>
            <h2 class="detail-title">${data.title}</h2>
            <div style="width: 100%; margin-bottom: 25px;"><img src="${data.image}" alt="${data.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px;"></div>
            <p class="detail-description">${data.description}</p>
            <div class="detail-card" style="border-left-color: ${data.color};">
                <h3>${data.subtitle}</h3>
                <ul>${data.items.map(item => `<li>${item.texte}</li>`).join('')}</ul>
            </div>
        </section>
    `;
}

function genererDetailServiceHTML(idService) {
    const data = servicesDetailsData[idService];
    if (!data) return `<p style="padding:40px; text-align:center;">Service indisponible.</p>`;
    return `
        <section class="services-detail-section fade-in container">
            <div style="margin-bottom: 30px;">
                <a href="#" data-page="services" class="back-link"><i class="fa-solid fa-arrow-left"></i> Retour aux Services</a>
            </div>
            <h2 class="detail-title">${data.title}</h2>
            <div style="width: 100%; margin-bottom: 25px;"><img src="${data.image}" alt="${data.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px;"></div>
            <p class="detail-description">${data.description}</p>
            <div class="detail-grid">
                ${data.sections.map(sec => `
                    <div class="detail-card">
                        <h3>${sec.titre}</h3>
                        <ul>${sec.items.map(item => `<li>${item}</li>`).join('')}</ul>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

// 4. MOTEUR DE NAVIGATION DYNAMIQUE, MENU BURGER & GESTION DU DIAPORAMA

let slideshowInterval = null;

function fermerMenuMobile() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('main-menu');
    if (navLinks) navLinks.classList.remove('active');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
}

function gererDiaporama() {
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
        slideshowInterval = null;
    }

    const slides = document.querySelectorAll('.hero-slideshow .slide');
    if (slides.length === 0) return;

    let currentSlide = 0;
    slideshowInterval = setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 4000);
}

function changerPage(clefPage) {
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    if (templatesPages[clefPage]) {
        mainContent.innerHTML = templatesPages[clefPage]();
    } else if (aproposDetailsData[clefPage]) {
        mainContent.innerHTML = genererDetailAproposHTML(clefPage);
    } else if (servicesDetailsData[clefPage]) {
        mainContent.innerHTML = genererDetailServiceHTML(clefPage);
    }

    document.querySelectorAll('.nav-links a').forEach(lien => {
        lien.classList.remove('active');
        if (lien.getAttribute('data-page') === clefPage) {
            lien.classList.add('active');
        }
    });

    gererDiaporama();
    fermerMenuMobile();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', (e) => {
    const ciblePage = e.target.closest('[data-page]');
    if (ciblePage) {
        e.preventDefault();
        const clef = ciblePage.getAttribute('data-page');
        changerPage(clef);
    }
});

document.addEventListener('submit', (e) => {
    if (e.target && e.target.id === 'contact-form') {
        e.preventDefault();
        const alertBox = document.getElementById('form-alert');
        if (alertBox) {
            const nomUtilisateur = document.getElementById('nom').value;
            alertBox.className = "alert alert-success";
            alertBox.innerHTML = `Merci <strong>${nomUtilisateur}</strong>, votre message a bien été envoyé ! Notre équipe vous contactera sous peu.`;
            alertBox.style.display = "block";
            e.target.reset();
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
    changerPage('accueil');

    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('main-menu');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navLinks.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
    }

    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');

    if (dropdownToggle && dropdownMenu) {
        dropdownToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropdownMenu.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.dropdown') && dropdownMenu.classList.contains('show')) {
                dropdownMenu.classList.remove('show');
            }
        });
    }
});