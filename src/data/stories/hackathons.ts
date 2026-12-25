import type { Story } from "@/types/story";

const img = "/images/projects/hackathons";

export const hackathons: Story = {
  slug: "hackathons",
  title: "Hackathons",
  context: "2026",
  intro:
    "Three hackathons I did in 2026, with 24 to 48 hours to build something and present it to judges. My team placed 1st at GeoHacks and 2nd at the IEEE Industry Hackathon.",
  cover: {
    src: `${img}/team-second-place.jpg`,
    alt: "The CityLink team on stage after placing second at the IEEE Industry Hackathon",
    position: "50% 40%",
  },
  steps: [
    {
      id: "geohacks",
      title: "GeoHacks: 1st place",
      text: "At GeoHacks we had 24 hours to turn raw satellite signals into the most accurate position we could. Ours was the most accurate in the competition.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/team.png`,
            alt: "The team holding their first-place certificates",
            caption: "First place at GeoHacks 2026.",
            position: "50% 57%",
          },
          {
            src: `${img}/certificate.png`,
            alt: "First-place certificate made out to Colby Cadden",
            caption: "The certificate.",
          },
          {
            src: `${img}/geohacks-code.png`,
            alt: "Python code that converts between coordinate systems",
            caption: "Some of the coordinate conversion code.",
            fit: "whole",
          },
        ],
      },
      more: {
        points: [
          "Processed raw RTK and PPP satellite data in Python",
          "Converted positions between geodetic and Cartesian coordinate frames",
          "Collected field data, then presented the method to the judges",
          "Team: Jayden Flitton, Calum Scotland, Erik Williams and me",
          "RTK corrects a position live using a nearby base station. PPP uses precise satellite orbit and clock data instead",
          "Geodetic means latitude, longitude and height. Cartesian means x, y and z in metres, which makes errors easier to measure",
          "We ran an accuracy analysis on each solution to compare them",
        ],
      },
    },
    {
      id: "citylink",
      title: "CityLink: 2nd of 200+ people",
      text: "When people report problems to Calgary's 311 line, the oldest request goes first. We built a scheduler that puts dangerous ones at the front and replans if a crew drops out. I built the scoring, the crew planning and the dashboard.",
      media: { kind: "coverage" },
      links: [
        { label: "Demo video", href: "https://www.loom.com/share/2ce1e6e3a2ad4423a2ba3e72450df7fa" },
        { label: "Code", href: "https://github.com/ColbyCadden/IEEE-Industry-Hackathon---Dispatch-agent" },
        { label: "Submission", href: "https://github.com/nagusubra/industry-hackathon-lab/issues/29" },
      ],
      below: [
        {
          src: `${img}/citylink-plan.png`,
          alt: "The CityLink dashboard with a map of Calgary and eight crews in different colours",
          caption: "The morning plan. Each colour is a crew, and large dots are safety jobs.",
          fit: "fill",
        },
        {
          src: `${img}/citylink-crew.png`,
          alt: "One crew selected, with its jobs on the map and in a list",
          caption: "One crew's jobs for the day, most urgent first.",
          fit: "fill",
        },
        {
          src: `${img}/citylink-replan.png`,
          alt: "The plan after crew 4 calls in sick, with a written summary of what changed",
          caption: "The new plan after a crew calls in sick.",
          fit: "fill",
        },
      ],
      more: {
        points: [
          "Cleaned 200 raw tickets from Calgary's open data down to 99 real field jobs",
          "Grouped jobs by area for 8 crews using k-means clustering",
          "When a crew goes offline, only the affected jobs move",
          "Checked 16 different scoring weights to make sure the result held up",
          "Team: Bennett Balogh, Jacob Hailemariam, Semir Haji and me",
          "Each ticket is scored on hazard type, how long it has waited and how many people reported it",
          "Result: 30 of 30 safety-critical jobs reached, against 16 when the oldest goes first",
          "An AI model (Claude API) turns plain-language crew updates into data. The scheduling itself is ordinary, repeatable code",
          "The live dashboard was built in Streamlit and shows why each job was picked",
          "48 jobs planned instead of 40, with the same 32 workers",
          "Average driving went from 4.2 km to 2.8 km per job, measured in a straight line",
          "When we took crew 4 out, 6 jobs moved to nearby crews and 6 were deferred. None of those 6 were safety jobs",
          "Supervisors can type an update or say it on a voice call, using ElevenLabs",
        ],
        pictures: [
          {
            src: `${img}/dashboard-presentation-wide.jpg`,
            alt: "The dispatch dashboard on screen",
            caption: "The dispatch dashboard on screen.",
          },
          {
            src: `${img}/presenting-citylink-demo.jpg`,
            alt: "The 3D city demo",
            caption: "The 3D city demo.",
            position: "0% 50%",
          },
        ],
      },
    },
    {
      id: "stage",
      title: "Presenting to the judges",
      text: "We presented CityLink in two rounds of live judging at the IEEE Industry Hackathon, and finished second overall.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/dashboard-presentation-closeup.jpg`,
            alt: "Colby presenting with a microphone",
            caption: "Presenting our results.",
            position: "50% 25%",
          },
          {
            src: `${img}/dashboard-presentation-wide.jpg`,
            alt: "Colby presenting the dashboard to a full room",
            caption: "Walking the judges through the dashboard.",
          },
          {
            src: `${img}/presenting-citylink-demo.jpg`,
            alt: "The team presenting the CityLink demo",
            caption: "The team demo.",
          },
          {
            src: `${img}/team-tc-banner-fitted.jpg`,
            alt: "The CityLink team beside the Tech Connect Alberta banner",
            caption: "The CityLink team.",
          },
        ],
      },
      more: {
        points: [
          "A 48-hour event run by the IEEE Southern Alberta Section Young Professionals",
          "Two live judging rounds, covering how the system is built and what it achieved",
          "We compared our plan directly with the current oldest-first method",
          "We also showed that changing the scoring weights 16 ways didn't change the result",
          "I set up the team's GitHub repository and fixed problems joining four people's work together",
        ],
        pictures: [
          {
            src: `${img}/team-second-place.jpg`,
            alt: "On stage after placing second",
            caption: "On stage after placing second.",
          },
          {
            src: `${img}/hackathon-banner-audience.jpg`,
            alt: "The opening session",
            caption: "The opening session.",
          },
        ],
      },
    },
    {
      id: "prepdeck",
      title: "PrepDeck: 24-hour meal planning app",
      text: "Swipe through meal cards to save the ones you like, track the food in your kitchen, and shop from a list sorted by store aisle. We went from an idea to a working app in one day at the Cursor hackathon. I worked on the barcode scanner, pantry and shopping list.",
      media: {
        kind: "video",
        src: "/videos/hackathons/prepdeck-demo.mp4",
        poster: `${img}/prepdeck-demo-poster.jpg`,
        alt: "Swiping meals into a collection, then opening the shopping list",
      },
      links: [
        { label: "Try the app", href: "https://cursor-hackathon-eight-iota.vercel.app/" },
        { label: "Code", href: "https://github.com/ColbyCadden/Cursor_Hackathon" },
      ],
      more: {
        points: [
          "Built with Next.js, React and TypeScript",
          "Recipes come from the Gemini and Groq AI models, called from the server",
          "Barcode scanning adds items to your inventory",
          "Team: Jayden Flitton, Calum Scotland and me",
          "The app tracks ingredients, meal choices and user profiles",
          "Shopping lists are made by comparing the meal plan with what you already have",
          "Scanning uses the browser's own barcode reader, along with the html5-qrcode and ZXing libraries",
          "50 meal cards, plus a form to make your own",
          "It works on phones and computers, and saves everything in the browser",
        ],
        pictures: [
          {
            src: `${img}/prepdeck-start.png`,
            alt: "The PrepDeck start page with its playing card logo",
            caption: "The start page.",
          },
          {
            src: `${img}/prepdeck-deck.png`,
            alt: "A meal card in the deck with its difficulty and price",
            caption: "Swipe right to save a meal, left to skip it.",
          },
          {
            src: `${img}/prepdeck-pantry.png`,
            alt: "The pantry page listing food and the portions left",
            caption: "The pantry counts how many portions are left.",
          },
          {
            src: `${img}/prepdeck-shop.png`,
            alt: "The shopping list grouped by store aisle",
            caption: "The shopping list, grouped by aisle.",
          },
        ],
      },
    },
  ],
};
