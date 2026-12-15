// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-team",
          title: "Team",
          description: "Current Sprockett Lab Members",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "How gut microbial communities assemble, transmit between hosts, and change over time.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "dropdown-news",
              title: "News",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/news/";
              },
            },{id: "dropdown-publications",
              title: "Publications",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/publications/";
              },
            },{id: "dropdown-code",
              title: "Code",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/repositories/";
              },
            },{id: "dropdown-teaching",
              title: "Teaching",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/teaching/";
              },
            },{id: "dropdown-funding",
              title: "Funding",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/funding/";
              },
            },{id: "dropdown-contact",
              title: "Contact",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/contact/";
              },
            },{id: "news-the-sprockett-lab-is-officially-ready-for-action",
          title: 'The Sprockett Lab is officially ready for action!',
          description: "",
          section: "News",},{id: "news-dan-attended-the-2025-north-carolina-microbiome-symposium-in-durham-nc",
          title: 'Dan attended the 2025 North Carolina Microbiome Symposium in Durham, NC.',
          description: "",
          section: "News",},{id: "news-dan-gave-the-microbiome-monthly-meetup-seminar-at-nc-state-university",
          title: 'Dan gave the Microbiome Monthly Meetup Seminar at NC State University.',
          description: "",
          section: "News",},{id: "news-alyssa-joined-the-lab-welcome-alyssa-sparkles-smile",
          title: 'Alyssa joined the lab. Welcome Alyssa! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-masters-student-toni-joined-the-lab-welcome-toni-smiley",
          title: 'Masters student Toni joined the lab. Welcome Toni! :smiley:',
          description: "",
          section: "News",},{id: "news-dan-gave-the-center-for-gastrointestinal-biology-and-disease-seminar-at-the-unc-school-of-medicine",
          title: 'Dan gave the Center for Gastrointestinal Biology and Disease Seminar at the UNC...',
          description: "",
          section: "News",},{id: "news-phd-student-juliana-started-her-research-rotation-in-the-lab-welcome-juliana-sunglasses",
          title: 'PhD student Juliana started her research rotation in the lab. Welcome Juliana! :sunglasses:...',
          description: "",
          section: "News",},{id: "news-dan-participated-in-the-interstellar-initiative-a-partnership-between-the-japan-agency-for-medical-research-and-development-amed-and-the-new-york-academy-of-sciences-nyas",
          title: 'Dan participated in the Interstellar Initiative, a partnership between the Japan Agency for...',
          description: "",
          section: "News",},{id: "news-dan-gave-the-eeb-seminar-at-wake-forest-university",
          title: 'Dan gave the EEB Seminar at Wake Forest University.',
          description: "",
          section: "News",},{id: "news-lab-visits-the-vervet-research-colony",
          title: 'Lab Visits the Vervet Research Colony',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-dan-gave-the-biological-sciences-seminar-at-kent-state-university",
          title: 'Dan gave the Biological Sciences Seminar at Kent State University.',
          description: "",
          section: "News",},{id: "news-phd-student-tuli-started-her-research-rotation-in-the-lab-welcome-tuli-sunglasses",
          title: 'PhD student Tuli started her research rotation in the lab. Welcome Tuli! :sunglasses:...',
          description: "",
          section: "News",},{id: "news-masters-student-alayna-joined-the-lab-welcome-alayna-smiley",
          title: 'Masters student Alayna joined the lab. Welcome Alayna! :smiley:',
          description: "",
          section: "News",},{id: "news-dan-gave-a-special-research-seminar-at-the-duke-microbiome-center-titled-ancient-partnerships-modern-insights-tracing-the-assembly-transmission-and-evolution-of-mammalian-gut-microbes",
          title: 'Dan gave a Special Research Seminar at the Duke Microbiome Center titled “Ancient...',
          description: "",
          section: "News",},{id: "news-phd-student-lizzie-molchan-started-her-research-rotation-in-the-lab-welcome-lizzie-sunglasses",
          title: 'PhD student Lizzie Molchan started her research rotation in the lab. Welcome Lizzie!...',
          description: "",
          section: "News",},{id: "news-dan-presents-at-sherwood-forest-elementary-career-day",
          title: 'Dan Presents at Sherwood Forest Elementary Career Day',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_17/";
            },},{id: "news-dan-gave-a-seminar-at-the-unc-department-of-biology-hosted-by-the-yitbarek-lab",
          title: 'Dan gave a Seminar at the UNC Department of Biology hosted by the...',
          description: "",
          section: "News",},{id: "news-alyssa-and-dan-visit-the-vervet-monkeys",
          title: 'Alyssa and Dan Visit the Vervet Monkeys',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_18/";
            },},{id: "projects-early-life-assembly-and-maternal-transmission",
          title: 'Early-Life Assembly and Maternal Transmission',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-social-transmission-of-the-microbiome",
          title: 'Social Transmission of the Microbiome',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-ancient-microbial-partnerships",
          title: 'Ancient Microbial Partnerships',
          description: "Why some gut bacteria stay with their hosts for millions of years.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-microplastics-and-the-microbiome",
          title: 'Microplastics and the Microbiome',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-microbiome-genotype-diet-interactions",
          title: 'Microbiome-Genotype-Diet Interactions',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-the-vaginal-microbiome-and-women-39-s-health",
          title: 'The Vaginal Microbiome and Women&amp;#39;s Health',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{
        id: 'social-bluesky',
        title: 'Bluesky',
        section: 'Socials',
        handler: () => {
          window.open("https://bsky.app/profile/danielsprockett.bsky.social", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/SprockettLab", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=2kfaOjwAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
