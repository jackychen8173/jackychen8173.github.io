// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "Software, research and data projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "Selected public code. The rest is on my GitHub profile.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Jacky Chen Full CV",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "projects-notare",
          title: 'Notare',
          description: "Tutoring platform with an AI assistant that drafts feedback for tutors to approve",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_notare/";
            },},{id: "projects-live-vancouver-transit-map",
          title: 'Live Vancouver Transit Map',
          description: "Streaming pipeline that shows late and bunched buses on a live map",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_transit-map/";
            },},{id: "projects-leaf-vein-simulation",
          title: 'Leaf Vein Simulation',
          description: "Simulating how the hormone auxin patterns leaf veins, in C++ and in the browser",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_plant-simulation/";
            },},{id: "projects-youth-data-explorer",
          title: 'Youth Data Explorer',
          description: "Interactive charts on Canadian youth for the Glocal Foundation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_youth-data-explorer/";
            },},{id: "projects-indoor-visual-place-recognition",
          title: 'Indoor Visual Place Recognition',
          description: "Finding where you are inside a building from a single photo",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_indoor-vpr/";
            },},{id: "projects-bc-covid-19-dashboard",
          title: 'BC COVID-19 Dashboard',
          description: "Two-page Power BI dashboard on BC public health data",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_covid-dashboard/";
            },},{id: "projects-applied-ai-projects",
          title: 'Applied AI Projects',
          description: "Text, image and detection models trained for a BCIT course",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_applied-ai/";
            },},{id: "projects-habitually",
          title: 'Habitually',
          description: "Habit tracker with streaks, weekly charts and a 365-day heatmap",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_habitually/";
            },},{id: "projects-memory-tracker",
          title: 'Memory Tracker',
          description: "Java analysis tool that finds which inputs use the most memory",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_memory-tracker/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%63%68%65%6E%38%31%37%33@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/jackychen8173", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jacky-chen8173", "_blank");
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
