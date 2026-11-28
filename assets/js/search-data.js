// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-started-my-ph-d-at-the-university-of-michigan",
          title: 'Started my Ph.D. at the University of Michigan',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2022-08-01-phd-start/";
            },},{id: "news-joined-prof-peter-seiler-39-s-group",
          title: 'Joined Prof. Peter Seiler&amp;#39;s group',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024-01-01-joined-seiler-group/";
            },},{id: "news-joint-nsf-project-with-arizona-state-university",
          title: 'Joint NSF project with Arizona State University',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024-09-01-nsf-asu-project/";
            },},{id: "news-started-working-on-control-barrier-functions",
          title: 'Started working on control barrier functions',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-06-01-cbf-project/";
            },},{id: "news-rackham-travel-grant",
          title: 'Rackham Travel Grant',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-02-01-rackham-travel-grant/";
            },},{id: "news-two-papers-at-acc-2026",
          title: 'Two papers at ACC 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-05-01-acc-papers/";
            },},{id: "news-paper-accepted-to-cdc-2026",
          title: 'Paper accepted to CDC 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-07-01-cdc-accepted/";
            },},{id: "news-embedded-m-s-conferred",
          title: 'Embedded M.S. conferred',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-08-31-ms-degree/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%75%6E%67%62%61%65%63@%75%6D%69%63%68.%65%64%75", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=78PQBbkAAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0000-9478-8414", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jungbae-chun-898278241", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/jungbaec", "_blank");
        },
      },{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/JungbaeChun_CV.pdf", "_blank");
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
