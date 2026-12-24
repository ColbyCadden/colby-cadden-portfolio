import type { CaseStudyContent } from "@/types/case-study";

const base = "/images/projects/ssrt-claw";

export const ssrtClawCaseStudy: CaseStudyContent = {
  meta: {
    slug: "ssrt-claw",
    title: "SSRT Rover Claw",
    subtitle:
      "The claw for the Schulich Space Rover Team's 2026-27 robotic arm, going to the Canadian International Rover Challenge (CIRC) in 2027. One jaw stays still, the other rides a lead screw. Four versions so far, all in SolidWorks.",
    subtitleBullets: ["V4 CAD is done and I've printed a finger. Next up is the rest of it."],
    status: "In progress / prototyping",
    toolsSummary:
      "Modelled in SolidWorks and prototyped on a 3D printer. The rail, carriage and housing are printed parts, the fingers are designed for TPU, and the screw, nuts, bearings, brackets and motor are bought.",
    projectType: "Schulich Space Rover Team · Claw team",
    heroImage: `${base}/v4-hero.jpg`,
    heroAlt: "V4 rover claw CAD render with black body and red fingers",
    hideHeroImage: true,
  },

  spec: [],

  sections: [
    {
      id: "cad-fabrication",
      label: "The Build",
      body: "The claw has to pick up whatever CIRC puts in front of it, and we don't know the exact objects yet. So I aimed for something simple that opens about 90 mm and is designed to hold 2.5 kg.\n\nV1 used a store-bought rail. Easy, but too expensive when the whole claw has to come in under about $400. So for V2 I designed my own rail and carriage, with loose steel balls that roll around in a loop inside the plastic.\n\nThe ball loop worked. I loaded it from every angle I could and the balls kept moving. What let me down was the moving piece, the part that joins the finger to the carriage. That joint was the weak spot.\n\nV4 fixes that joint, shortens the carriage to save weight, and smooths out the turn inside the ball loop. The motor and gears also finally have a proper housing instead of hanging out in the open.",
    },
  ],

  versions: [
    {
      id: "v1",
      version: "V1",
      title: "Bought rail, one finger",
      bullets: [
        "October 2026. First time the whole idea was in one assembly.",
        "Rail and carriage straight out of the McMaster catalogue.",
        "The finger is ribbed so it bends around whatever it grabs.",
        "Printed a small-scale copy to see how the parts fit together. No motor yet.",
      ],
      gallery: [
        { src: `${base}/v1-iso.jpg`, alt: "V1 claw CAD, isometric view with one finger on a bought rail", objectFit: "contain" },
        { src: `${base}/v1-exploded.jpg`, alt: "V1 claw exploded view with finger, moving piece, rail and lead screw", objectFit: "contain" },
        { src: `${base}/v1-side.jpg`, alt: "V1 claw side view showing the ribbed finger", objectFit: "contain" },
        { src: `${base}/v1-back.jpg`, alt: "V1 claw rear view showing the flat gripping face", objectFit: "contain" },
      ],
      spec: [
        { label: "Rail", value: "Bought, McMaster-Carr" },
        { label: "Finger", value: "One, 140 mm, ribbed" },
        { label: "Drive", value: "Lead screw, no motor" },
        { label: "Main issue", value: "Rail cost too much for the budget" },
      ],
    },
    {
      id: "v2",
      version: "V2",
      title: "Printed ball-bearing carriage",
      bullets: [
        "Early November 2026. Dropped the bought rail and drew my own.",
        "4 mm steel balls run in four loops, two on each side.",
        "The end caps turn the balls around and send them back through the carriage.",
        "Finger went from 140 mm down to 112 mm.",
      ],
      gallery: [
        { src: `${base}/v2-iso.jpg`, alt: "V2 claw CAD, isometric view on the printed rail", objectFit: "contain" },
        { src: `${base}/v2-exploded.jpg`, alt: "V2 printed parts exploded: finger, moving piece, end caps, carriage and rail", objectFit: "contain" },
        { src: `${base}/v2-carriage-exploded.jpg`, alt: "V2 carriage with both end caps pulled off", objectFit: "contain" },
        { src: `${base}/v2-carriage-end.jpg`, alt: "V2 carriage and rail, end view showing the ball channels", objectFit: "contain" },
      ],
      spec: [
        { label: "Rail", value: "3D printed, 180 mm long" },
        { label: "Carriage", value: "Printed, 4 mm chrome steel balls" },
        { label: "Finger", value: "One, 112 mm, ribbed" },
        { label: "Main issue", value: "Still nothing turning the screw" },
      ],
    },
    {
      id: "v3",
      version: "V3",
      title: "Motor, gears and first real print",
      bullets: [
        "Mid November 2026. Added a stepper motor and a pair of mitre gears.",
        "The gears turn the drive 90 degrees so the motor doesn't stick out the end.",
        "Printed the carriage and tested it. The ball loop held up at every angle I loaded it from.",
        "Found the weak spot: where the moving piece connects.",
      ],
      gallery: [
        { src: `${base}/v3-print-carriage-crop.jpg`, alt: "Printed V3 rail, carriage and moving piece on a desk", objectFit: "cover" },
        { src: `${base}/v3-iso.jpg`, alt: "V3 claw CAD, isometric view with motor and mitre gears exposed", objectFit: "contain" },
        { src: `${base}/v3-drive-closeup.jpg`, alt: "V3 stepper motor and mitre gears driving the lead screw", objectFit: "contain" },
      ],
      spec: [
        { label: "Motor", value: "Stepper with 1:1 mitre gears" },
        { label: "Tested", value: "Printed rail and ball carriage" },
        { label: "What worked", value: "Ball loop, at every load angle" },
        { label: "Main issue", value: "Weak moving piece joint, exposed gears" },
      ],
    },
    {
      id: "v4",
      version: "V4",
      title: "Two fingers, closed housing",
      bullets: [
        "December 2026. Nearly every part got redrawn.",
        "Fixed the moving piece joint and made the carriage shorter to cut weight.",
        "Smoother turn inside the ball loop.",
        "Two fingers now, each on a dovetail so they can be swapped.",
        "Motor and gears sit inside a housing with a lid. Metal L-brackets tie it to the rail.",
      ],
      gallery: [
        { src: `${base}/v4-hero.jpg`, alt: "V4 claw CAD render, black body with red fingers", objectFit: "contain" },
        { src: `${base}/v4-underside.jpg`, alt: "V4 claw from behind showing the rail and L-brackets", objectFit: "contain" },
        { src: `${base}/v4-housing-open.jpg`, alt: "V4 housing with the lid off showing the motor and mitre gears", objectFit: "contain" },
        { src: `${base}/v4-section-full.jpg`, alt: "V4 claw cut in half from above, showing both fingers and the lead screw", objectFit: "contain" },
      ],
      spec: [
        { label: "Motor", value: "NEMA 14 stepper, 1:1 mitre gears" },
        { label: "Screw", value: "3/8\"-12 Acme, two nuts, bearing at each end" },
        { label: "Opening", value: "About 90 mm" },
        { label: "Status", value: "CAD done, one finger printed" },
      ],
    },
  ],

  storySections: [
    {
      id: "sketches",
      title: "Sketches",
      intro: "Pages from my OneNote, roughly in order.",
      showCaptions: true,
      largeImages: true,
      images: [
        { id: "sketch-drive", src: `${base}/sketch-01-drive-ideas.jpg`, alt: "Handwritten notes and sketches of the lead screw, motor box and two claw layouts", caption: "October. Working out how the motor turns the screw and how the jaw moves.", objectFit: "contain" },
        { id: "sketch-ball-grooves", src: `${base}/sketch-02-ball-grooves.jpg`, alt: "Sketched cross-sections of the rail, carriage and steel balls", caption: "How the balls sit between the parts. Rail in black, carriage in purple, balls in blue.", objectFit: "contain" },
        { id: "sketch-mounts-housing", src: `${base}/sketch-03-mounts-and-housing.jpg`, alt: "CAD screenshots with hand-drawn finger mounts, motor housing and dimensions on top", caption: "Drawing the finger mounts and motor housing right on top of the CAD.", objectFit: "contain" },
      ],
    },
    {
      id: "first-print",
      title: "First print",
      intro: "Some of the parts off the printer.",
      showCaptions: true,
      largeImages: true,
      images: [
        { id: "print-carriage", src: `${base}/v3-print-carriage.jpg`, alt: "White 3D printed rail with the carriage and moving piece on it", caption: "Printed rail, carriage and moving piece. No finger or screw on it here.", objectFit: "cover" },
        { id: "print-finger", src: `${base}/v4-print-finger.jpg`, alt: "Black ribbed V4 finger printed in TPU, bending in a hand", caption: "A V4 finger printed in TPU. Push on the flat side and it curls.", objectFit: "cover" },
      ],
    },
    {
      id: "ball-carriage",
      title: "The ball carriage",
      intro: "Steel balls rolling in printed plastic. This is the part that held up in testing.",
      showCaptions: true,
      largeImages: true,
      zoomable: true,
      images: [
        { id: "carriage-see-through", src: `${base}/carriage/01-carriage-see-through.png`, alt: "CAD render of the V4 carriage drawn see-through on the rail, with four loops of balls inside, orange where they carry load and silver where they roll back", caption: "See-through carriage. Orange balls are carrying load, silver ones are rolling back around.", objectFit: "contain" },
        { id: "carriage-cross-section", src: `${base}/carriage/02-cross-section.png`, alt: "CAD cross-section of the V4 carriage around the rail, with loaded balls in two rows on each side, 28.0 mm apart across the rail and 8.5 mm apart in height", caption: "Cut across the rail. Four rows hold on from the top and from below, so it can't lift off.", objectFit: "contain" },
        { id: "carriage-ball-groove", src: `${base}/carriage/03-ball-in-groove.png`, alt: "CAD close-up of a 4.00 mm ball between the rail and carriage grooves, with a 0.12 mm gap around the ball and 0.5 mm between the rail and carriage", caption: "4 mm ball in a 4.24 mm groove. The rail and carriage grooves share the same centre.", objectFit: "contain" },
        { id: "carriage-ball-loop", src: `${base}/carriage/04-ball-loop.png`, alt: "CAD view from above, cut through two of the ball loops, with 40 mm of each loop carrying load and a 3.4 mm turn at each end", caption: "One full lap. 24 balls per loop, with a bit of spare room so they don't jam.", objectFit: "contain" },
        { id: "carriage-rows", src: `${base}/carriage/06-which-rows-work.png`, alt: "Four diagrams of which ball rows take the load when the carriage is pushed down, lifted, shoved sideways or tipped by the finger", caption: "Which rows work depends on the push. Tipping is the big one because the finger is tall.", objectFit: "contain" },
        { id: "carriage-math", src: `${base}/carriage/07-the-math.png`, alt: "Worked estimates for how many balls fit in a loop, how hard the finger tips the carriage and the load on the hardest-working ball", caption: "Rough numbers: about 24 N on the hardest-working ball at a 50 N squeeze.", objectFit: "contain" },
      ],
    },
    {
      id: "inside-drive",
      title: "Inside V4",
      intro: "Section views, because all the good stuff is hidden now.",
      showCaptions: true,
      zoomable: true,
      images: [
        { id: "carriage-exploded", src: `${base}/carriage/05-exploded.png`, alt: "CAD render of the V4 carriage lifted off the rail with one end cap pulled away, showing all 96 balls in four loops of 24", caption: "Carriage lifted off the rail. V4 is 60 mm long, down from 70 mm, with 13% less plastic.", objectFit: "contain" },
        { id: "tech-iso", src: `${base}/v4-technical-iso.jpg`, alt: "V4 claw in grey-blue technical colours", caption: "Working colours. Grey-blue is printed, silver is bought.", objectFit: "contain" },
        { id: "section-drive", src: `${base}/v4-section-drive.jpg`, alt: "Section view along the V4 lead screw", caption: "Motor on the left, screw along the bottom, moving jaw in the middle.", objectFit: "contain" },
        { id: "section-motor", src: `${base}/v4-section-motor.jpg`, alt: "Section view of the V4 motor and mitre gears", caption: "The corner where the motor meets the screw.", objectFit: "contain" },
        { id: "section-nuts", src: `${base}/v4-section-nuts.jpg`, alt: "Section view of two Acme nuts on the V4 lead screw", caption: "Two nuts instead of one, so the jaw wobbles less.", objectFit: "contain" },
        { id: "moving-jaw", src: `${base}/v4-moving-jaw.jpg`, alt: "Close-up of the V4 moving jaw and finger dovetail", caption: "The new moving piece. This is the joint that was weak before.", objectFit: "contain" },
        { id: "iso", src: `${base}/v4-iso.jpg`, alt: "V4 claw in black and red, isometric view", caption: "Same claw in black and red.", objectFit: "contain" },
      ],
    },
  ],

  v3Direction: {
    label: "What's next",
    focus: [
      "Print the rest of V4 and see if the new joint holds",
      "Run it with the real motor",
      "Bolt it to the rest of the arm",
      "Make swappable fingers for specific tasks, like a scoop for soil samples",
    ],
  },

  visuals: [],
};
