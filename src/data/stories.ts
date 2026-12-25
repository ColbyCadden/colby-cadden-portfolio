import type { Story } from "@/types/story";

const claw = "/images/projects/ssrt-claw";
const arm = "/images/projects/robotic-arm";
const cars = "/images/projects/car-origin-classifier";
const boat = "/images/projects/waterborne-rescue-vessel";
const bear = "/images/projects/bear-spray-quick-release";
const hack = "/images/projects/hackathons";

/** The short version of every project. The full write-ups live in case-studies/ and hackathons.ts. */
export const stories: Story[] = [
  {
    slug: "ssrt-claw",
    title: "SSRT Rover Claw",
    context: "Schulich Space Rover Team",
    pitch:
      "A motorized claw for our student-built rover, so it can pick things up at a national competition in 2027.",
    cover: {
      src: `${claw}/cutouts/v4-iso.webp`,
      alt: "Render of the claw, black body with two red fingers",
    },
    facts: [
      { label: "My part", value: "Claw design, CAD and prototyping" },
      { label: "Team", value: "Claw team, Schulich Space Rover Team" },
      { label: "When", value: "October 2026 to now" },
      { label: "Tools", value: "SolidWorks, 3D printing" },
    ],
    steps: [
      {
        id: "job",
        label: "The job",
        title: "Grab whatever the judges choose",
        text: "We won't know what the rover has to pick up until we get there. So I aimed for something simple: it opens about 90 mm, is designed to hold 2.5 kg, and has soft fingers that bend around whatever they grab.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${claw}/cutouts/v4-hero.webp`,
              alt: "The claw from above with both fingers pointing down",
              caption: "Version 4, the current design.",
            },
            {
              src: `${claw}/cutouts/v4-underside.webp`,
              alt: "The claw from behind, showing the rail and lead screw",
              caption: "From behind, with the rail it slides on.",
            },
            {
              src: `${claw}/v4-print-finger.jpg`,
              alt: "Black ribbed finger bending in a hand",
              caption: "A printed finger. Push on the flat side and it curls.",
            },
          ],
        },
        detail: [
          "Competition: Canadian International Rover Challenge (CIRC) 2027",
          "Budget: the whole claw has to come in under about $400",
          "Fingers printed in TPU, each on a dovetail so they can be swapped",
        ],
      },
      {
        id: "apart",
        label: "Inside",
        title: "One finger stays still, the other moves",
        text: "A small motor turns a long screw. As the screw turns, the moving finger slides along the rail to open or close the claw.",
        media: { kind: "explode" },
        still: { src: `${claw}/explode/54.webp`, alt: "The claw with every part pulled apart" },
        detail: [
          "NEMA 14 stepper motor with 1:1 mitre gears, so the motor doesn't stick out the end",
          '3/8"-12 Acme lead screw with a bearing at each end',
          "Two nuts instead of one, so the jaw wobbles less",
        ],
      },
      {
        id: "rail",
        label: "The rail",
        title: "I designed my own ball-bearing rail",
        text: "A store-bought rail cost too much for our budget. So I made one: 96 steel balls roll in loops inside printed plastic. The orange ones carry the load, and the silver ones roll back around to the start.",
        media: { kind: "carriage" },
        still: {
          src: `${claw}/carriage/01-carriage-see-through.png`,
          alt: "See-through render of the carriage with loops of steel balls",
        },
        detail: [
          "Four loops of 24 balls, each 4 mm, in a 4.24 mm groove",
          "The rail and carriage never touch: 0.5 mm of clearance",
          "60 mm long, down from 70 mm, with 13% less plastic",
        ],
      },
      {
        id: "print",
        label: "First print",
        title: "The rail passed. One joint didn't.",
        text: "I printed version 3 and pushed on it from every angle I could, and the balls kept rolling. The weak spot was the piece that joins the finger to the rail, so I redesigned it.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${claw}/v3-print-carriage.jpg`,
              alt: "White 3D printed rail with the carriage and moving piece on it",
              caption: "Printed rail, carriage and moving piece.",
              position: "42% 60%",
            },
            {
              src: `${claw}/v4-moving-jaw.jpg`,
              alt: "Close-up of the redesigned moving jaw",
              caption: "The redesigned joint in version 4.",
            },
          ],
        },
      },
      {
        id: "versions",
        label: "Versions",
        title: "Four versions in three months",
        text: "Each one fixes what was wrong with the one before.",
        media: {
          kind: "versions",
          versions: [
            {
              label: "V1",
              date: "Oct",
              line: "One finger on a store-bought rail. It worked on screen, but the rail was too expensive.",
              shot: { src: `${claw}/cutouts/v1-iso.webp`, alt: "Version 1, one finger on a bought rail" },
            },
            {
              label: "V2",
              date: "Early Nov",
              line: "My own printed rail and carriage, running on steel balls.",
              shot: { src: `${claw}/cutouts/v2-iso.webp`, alt: "Version 2 on the printed rail" },
            },
            {
              label: "V3",
              date: "Mid Nov",
              line: "Added the motor and gears, and printed it for the first time.",
              shot: { src: `${claw}/cutouts/v3-iso.webp`, alt: "Version 3 with its motor and gears showing" },
            },
            {
              label: "V4",
              date: "Dec",
              line: "Two fingers, a stronger joint, and a closed housing for the motor.",
              shot: { src: `${claw}/cutouts/v4-iso.webp`, alt: "Version 4 in black and red" },
            },
          ],
        },
        still: { src: `${claw}/cutouts/v2-iso.webp`, alt: "Version 2 on the printed rail" },
      },
    ],
    outcome: {
      title: "What's next",
      text: "The version 4 CAD is done and one finger is printed. Next I'll run a stress analysis and fit the claw to the rest of the rover's arm.",
    },
  },

  {
    slug: "hackathons",
    title: "Hackathons",
    context: "Three events in 2026",
    pitch:
      "Teams get a day or two to build something that works, then present it to judges. We won one and came second in another.",
    cover: {
      src: `${hack}/team-second-place.jpg`,
      alt: "The CityLink team on stage after placing second at the IEEE Industry Hackathon",
      position: "50% 40%",
    },
    facts: [
      { label: "Results", value: "1st at GeoHacks, 2nd at the IEEE Industry Hackathon" },
      { label: "My part", value: "Coding, algorithms, dashboards and presenting" },
      { label: "Teams", value: "Three or four people" },
      { label: "Tools", value: "Python, Streamlit, Next.js, AI APIs" },
    ],
    steps: [
      {
        id: "geohacks",
        label: "GeoHacks",
        title: "1st place: pinpointing a location",
        text: "At GeoHacks we had 24 hours to turn raw satellite signals into the most accurate position we could. Ours was the most accurate in the competition.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${hack}/team.png`,
              alt: "The team holding their first-place certificates",
              caption: "First place at GeoHacks 2026.",
              position: "50% 57%",
            },
            {
              src: `${hack}/certificate.png`,
              alt: "First-place certificate made out to Colby Cadden",
              caption: "The certificate.",
            },
            {
              src: `${hack}/geohacks-code.png`,
              alt: "Python code that converts between coordinate systems",
              caption: "Some of the coordinate conversion code.",
              fit: "whole",
            },
          ],
        },
        detail: [
          "Processed raw RTK and PPP satellite data in Python",
          "Converted positions between geodetic and Cartesian coordinate frames",
          "Collected field data, then presented the method to the judges",
          "Team: Jayden Flitton, Calum Scotland, Erik Williams and me",
        ],
      },
      {
        id: "citylink",
        label: "CityLink",
        title: "2nd of 200+ people: urgent jobs first",
        text: "When people report problems to Calgary's 311 line, the oldest request goes first. We built a scheduler that puts dangerous ones at the front and replans if a crew drops out. I built the scoring, the crew planning and the dashboard.",
        media: { kind: "coverage" },
        still: { src: `${hack}/presenting-citylink-demo.jpg`, alt: "The team presenting the CityLink demo" },
        detail: [
          "Cleaned 200 raw tickets from Calgary's open data down to 99 real field jobs",
          "Grouped jobs by area for 8 crews using k-means clustering",
          "When a crew goes offline, only the affected jobs move",
          "Checked 16 different scoring weights to make sure the result held up",
          "Team: Bennett Balogh, Jacob Hailemariam, Semir Haji and me",
        ],
      },
      {
        id: "stage",
        label: "On stage",
        title: "Then we had to explain it",
        text: "We presented CityLink in two rounds of live judging at the IEEE Industry Hackathon, and finished second overall.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${hack}/dashboard-presentation-closeup.jpg`,
              alt: "Colby presenting with a microphone",
              caption: "Presenting our results.",
              position: "50% 25%",
            },
            {
              src: `${hack}/dashboard-presentation-wide.jpg`,
              alt: "Colby presenting the dashboard to a full room",
              caption: "Walking the judges through the dashboard.",
            },
            {
              src: `${hack}/presenting-citylink-demo.jpg`,
              alt: "The team presenting the CityLink demo",
              caption: "The team demo.",
            },
            {
              src: `${hack}/team-tc-banner-fitted.jpg`,
              alt: "The CityLink team beside the Tech Connect Alberta banner",
              caption: "The CityLink team.",
            },
          ],
        },
      },
      {
        id: "prepdeck",
        label: "PrepDeck",
        title: "A meal planner, built in 24 hours",
        text: "PrepDeck keeps track of the food you already have and plans meals around it. We went from an idea to a working app in one day at the Cursor hackathon.",
        media: {
          kind: "chain",
          items: [
            "Scan your groceries",
            "Get recipes that use them",
            "Build a meal plan",
            "Buy only what's missing",
          ],
        },
        detail: [
          "Built with Next.js, React and TypeScript",
          "Recipes come from the Gemini and Groq AI models, called from the server",
          "Barcode scanning adds items to your inventory",
          "Team: Jayden Flitton, Calum Scotland and me",
        ],
      },
    ],
    outcome: {
      title: "How they went",
      text: "First place at GeoHacks, second out of more than 200 people at the IEEE Industry Hackathon, and a working app at the Cursor hackathon.",
    },
  },

  {
    slug: "robotic-arm",
    title: "Sensor-Activated Robotic Arm",
    context: "Personal project",
    pitch: "A robot arm with a sensor in its palm, so it closes its grip by itself when something is there.",
    cover: {
      src: `${arm}/gripper-v4-arm-iso.png`,
      alt: "Render of the robot arm standing on its rail",
    },
    facts: [
      { label: "My part", value: "Design, 3D printing, wiring and code" },
      { label: "When", value: "2025 to now" },
      { label: "Tools", value: "Fusion 360, 3D printing, C++" },
      { label: "Electronics", value: "ESP32, Arduino Nano, distance sensor, servos" },
    ],
    steps: [
      {
        id: "v1",
        label: "Version 1",
        title: "The first one worked, barely",
        text: "I wanted a gripper that grabs on its own, without me controlling every move. This one did, but its motor was so heavy that the gripper sagged, and it only sensed things held at the exact right angle.",
        media: {
          kind: "video",
          src: "/videos/robotic-arm/gripper-test.mp4",
          poster: `${arm}/gripper-test-poster.jpg`,
          alt: "Testing the first gripper by hand",
        },
        still: {
          src: `${arm}/gripper-test-poster.jpg`,
          alt: "Testing the first gripper by hand",
          position: "50% 30%",
        },
        detail: [
          "MS24 servo: strong, but too heavy for the gripper",
          "VL6180X distance sensor triggers the grip",
          "Driven by an Arduino Nano",
        ],
      },
      {
        id: "v2",
        label: "Version 2",
        title: "Fingers that stay parallel",
        text: "I switched to a much lighter motor and redesigned the linkage. Now the fingers close straight together instead of pinching at an angle.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${arm}/gripper-v2-linkage.png`,
              alt: "Top view of the linkage, with gears and coloured links",
              caption: "Gears turn both links together, so the fingers stay parallel.",
            },
            {
              src: `${arm}/gripper-v2-iso.png`,
              alt: "Version 2 gripper with its jaws open",
              caption: "Version 2.",
            },
          ],
        },
        detail: [
          "SG90 servo driving a rack and pinion with a four-bar linkage",
          "Triangular cutouts in the jaws to save weight",
        ],
      },
      {
        id: "v3",
        label: "Version 3",
        title: "From a gripper to a full arm",
        text: "Next I gave it a shoulder and an elbow. The links are cross-braced so the arm doesn't bend under its own weight, and stronger motors carry the load.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${arm}/gripper-v3-arm-iso.png`,
              alt: "The full arm with shoulder, elbow and gripper",
              caption: "The full arm.",
            },
            {
              src: `${arm}/gripper-v3-sensor-underside.png`,
              alt: "Underside of the gripper showing the blue sensor in the palm",
              caption: "The blue part is the sensor that triggers the grip.",
            },
          ],
        },
        detail: ["RDS3225 25 kg servos at the shoulder and elbow", "VL53L0X distance sensor in the palm"],
      },
      {
        id: "v4",
        label: "Version 4",
        title: "Now it slides along a rail",
        text: "Instead of being bolted to one spot, the whole arm rides along a track, so it can reach far more of the table. This is the one I'm proudest of.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${arm}/gripper-v4-arm-front.png`,
              alt: "The arm on its rail, from the front",
              caption: "The arm on its rail.",
            },
            {
              src: `${arm}/gripper-v4-gripper-iso.png`,
              alt: "Close-up of the gripper with the rail behind it",
              caption: "The gripper up close.",
            },
            { src: `${arm}/gripper-v4-arm-side.png`, alt: "The arm from the side", caption: "Side view." },
          ],
        },
        detail: ["Belt-driven rail with a stepper motor", "Same arm as version 3, with a refined gripper"],
      },
    ],
    outcome: {
      title: "What's next",
      text: "It's still a prototype. After the next print I'll tune how close something has to be before it grabs, and tighten the fit of the jaws.",
    },
  },

  {
    slug: "car-origin-classifier",
    title: "Machine Learning kNN Classifier",
    context: "ENDG 319 team research project",
    pitch: "Can a computer tell where a car is from just by its numbers? Ours was right 71% of the time.",
    cover: {
      src: `${cars}/weight-vs-mpg.png`,
      alt: "Chart of 392 cars by weight and fuel efficiency, coloured by where they come from",
      fit: "whole",
    },
    facts: [
      { label: "My part", value: "Data analysis and model tuning" },
      { label: "Team", value: "Four people" },
      { label: "When", value: "2026" },
      { label: "Tools", value: "Python, pandas, scikit-learn" },
    ],
    steps: [
      {
        id: "how",
        label: "How it works",
        title: "It asks the four most similar cars",
        text: "To guess where a car is from, the model finds the four cars most like it and lets them vote. Tap any car to try it.",
        media: { kind: "neighbours" },
        still: { src: `${cars}/weight-vs-mpg.png`, alt: "Chart of 392 cars by weight and fuel efficiency" },
        detail: [
          "The method is called k-nearest neighbours (kNN), here with k = 4",
          "It compares fuel efficiency, horsepower, weight and acceleration",
          "All four are scaled first. Otherwise weight, in the thousands, would drown out the rest",
          "Data: 392 cars from 1970 to 1982, from the public UCI Auto MPG dataset",
        ],
      },
      {
        id: "tuning",
        label: "Tuning",
        title: "The perfect score was a trap",
        text: "We tried 60 different settings. One got 100% on the cars it had studied, because it had simply memorized them. We threw it out and picked the one that did best on cars it had never seen.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${cars}/k-sweep.png`,
              alt: "Accuracy for each setting. The gap between the lines on the left is the model memorizing.",
              caption: "Purple is cars it studied, yellow is new cars. A big gap means it's memorizing.",
              fit: "whole",
            },
          ],
        },
        detail: [
          "k from 1 to 30, with two ways of scaling the data",
          "Chosen: k = 4 with StandardScaler",
          "k = 1 was the overfit one",
        ],
      },
      {
        id: "result",
        label: "Results",
        title: "71.4% right, and we know why it misses",
        text: 'Always guessing "USA" would get 58.2%. American cars were easy to spot at 88%, because they were big and heavy. Small European and Japanese cars look alike on paper, so it mixed those up.',
        media: {
          kind: "shots",
          shots: [
            {
              src: `${cars}/confusion-matrix.png`,
              alt: "Table of predictions for the 98 test cars",
              caption: "Each row is where the cars are really from. The diagonal is what it got right.",
              fit: "whole",
            },
            {
              src: `${cars}/pairplot.png`,
              alt: "Every pair of measurements plotted against each other",
              caption: "Every measurement against every other.",
              fit: "whole",
            },
          ],
        },
        detail: [
          "70 of 98 test cars correct",
          "USA 50 of 57, Europe 12 of 24, Japan 8 of 17",
          "One limit: we picked k using the same test cars, so the real score may be slightly lower",
        ],
      },
    ],
    outcome: {
      title: "The answer",
      text: "Partly. Size and power give away the big American cars, but four numbers aren't enough to tell small cars apart.",
    },
  },

  {
    slug: "waterborne-rescue-vessel",
    title: "Waterborne Rescue Vessel",
    context: "ENGG 200 team design project",
    pitch: "A remote-controlled rescue boat that carries a load and steers around obstacles.",
    cover: {
      src: `${boat}/hero-pool-navigation.png`,
      alt: "The boat steering around obstacles in a test pool",
      position: "60% 60%",
    },
    facts: [
      { label: "My part", value: "Hull and roof design, propulsion, assembly and testing" },
      { label: "When", value: "2025" },
      { label: "Tools", value: "Fusion 360, 3D printing, Python" },
      { label: "Electronics", value: "Raspberry Pi Pico, Bluetooth controller" },
    ],
    steps: [
      {
        id: "plan",
        label: "The plan",
        title: "Float, stay dry and steer",
        text: "The boat had to carry a load, stay upright, keep its electronics dry and weave through obstacles. We chose two hulls side by side for stability, and planned where everything would go before printing.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${boat}/design-early-sketch.png`,
              alt: "Hand-drawn sketch of a boat with two hulls",
              caption: "The first sketch.",
            },
            {
              src: `${boat}/design-twin-hull-layout.png`,
              alt: "Early layout with notes on the hulls, motors and load",
              caption: "Planning the hulls, motors and load.",
            },
          ],
        },
      },
      {
        id: "first",
        label: "First print",
        title: "The first one sat too low",
        text: "It proved we could print the shape, but the hulls were too shallow for the load and there was barely room for the wiring.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${boat}/v2-hull-isometric.png`,
              alt: "CAD model of the first hull",
              caption: "The first hull we printed.",
            },
            {
              src: `${boat}/build-electronics-wiring.png`,
              alt: "Motors, driver and battery wired up on a printed base",
              caption: "Fitting in the motors and battery.",
              position: "50% 60%",
            },
          ],
        },
      },
      {
        id: "redesign",
        label: "Redesign",
        title: "Deeper hulls and a sealed roof",
        text: "Deeper hulls floated better, and a new roof with a sealing lip kept the electronics dry when we splashed it. The geared propellers still weren't strong enough.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${boat}/test-v7-bench-prototype.png`,
              alt: "Red and white prototype on the workbench",
              caption: "The redesign on the bench.",
            },
            {
              src: `${boat}/with-roof.png`,
              alt: "CAD model with the roof on",
              caption: "The roof, with a pocket for the load.",
            },
            {
              src: `${boat}/build-geared-propulsion.png`,
              alt: "Printed gears and propellers",
              caption: "The geared drive we later dropped.",
              position: "50% 30%",
            },
          ],
        },
        detail: [
          "Sealing built into the CAD: lips and wire tunnels instead of tape",
          "More outer layers in the print to stop leaks",
        ],
      },
      {
        id: "team",
        label: "The build",
        title: "Built and tested as a team",
        text: "We printed, wired and soldered it in the makerspace, then lowered it into the pool to check that it floated before trusting it with the electronics.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${boat}/build-makerspace-team.png`,
              alt: "The team working on the boat in the makerspace",
              caption: "In the makerspace.",
            },
            {
              src: `${boat}/test-buoyancy.png`,
              alt: "Lowering the boat into the pool",
              caption: "First float test.",
              position: "50% 40%",
            },
            {
              src: `${boat}/build-propellers.png`,
              alt: "Three printed propeller designs",
              caption: "Three propellers we compared.",
              position: "50% 45%",
            },
          ],
        },
      },
      {
        id: "pool",
        label: "Pool day",
        title: "It made it through the course",
        text: "We dropped the gears and connected the motors straight to the propellers. It steered through the obstacles with its load on board, and stayed dry the whole run.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${boat}/hero-pool-navigation.png`,
              alt: "The boat steering around obstacles in a test pool",
              caption: "The final run.",
              position: "60% 60%",
            },
            {
              src: `${boat}/test-pool-obstacles.png`,
              alt: "The boat turning past floating obstacles",
              caption: "Turning past an obstacle.",
            },
            {
              src: `${boat}/build-vessel-controller-top.png`,
              alt: "The finished boat with its controller",
              caption: "The finished boat and its controller.",
            },
          ],
        },
      },
    ],
    outcome: {
      title: "How it ended",
      text: "A working boat after four major versions. The wiring still needed tidying, and the motors needed small alignment fixes.",
    },
  },

  {
    slug: "bear-spray-quick-release",
    title: "Quick-Release Bear Spray Holder",
    context: "ENME 101 team project",
    pitch: "A backpack mount that puts bear spray in your hand in one motion.",
    cover: {
      src: `${bear}/prototype-worn-hero.png`,
      alt: "Colby wearing the holder on his backpack strap",
      position: "50% 28%",
    },
    facts: [
      { label: "My part", value: "Mechanical design, CAD and prototyping" },
      { label: "Team", value: "Tyson, Daniel, Bennett and me" },
      { label: "When", value: "2026" },
      { label: "Tools", value: "SolidWorks, 3D printing" },
    ],
    steps: [
      {
        id: "problem",
        label: "The problem",
        title: "A bear can run 50 km/h",
        text: "You may only have seconds. Most holders use zippers or clips that are slow to open, and many hikers keep the can in a side pocket they can't reach in a hurry.",
        media: {
          kind: "shots",
          tall: true,
          shots: [
            {
              src: `${bear}/prototype-closeup.png`,
              alt: "The can held at chest height on a backpack strap",
              caption: "Our answer: keep it at chest height.",
              position: "50% 30%",
            },
            {
              src: `${bear}/prototype-backpack-front.png`,
              alt: "The holder on a backpack strap from the front",
              caption: "On the strap.",
              position: "50% 50%",
            },
          ],
        },
      },
      {
        id: "idea",
        label: "The idea",
        title: "Pull up and it's free",
        text: "One half straps to your backpack and the other holds the can. They slide together, and magnets keep them in place until you pull.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${bear}/cutouts/assembly-iso.webp`,
              alt: "CAD model, red strap plate locked onto the grey can holder",
              caption: "Red goes on the strap, grey holds the can.",
            },
            {
              src: `${bear}/cutouts/dovetail-section.webp`,
              alt: "The joint cut in half, showing how the two parts lock",
              caption: "The joint cut in half. This shape is called a dovetail.",
            },
            {
              src: `${bear}/cutouts/mounting-base.webp`,
              alt: "The strap plate on its own",
              caption: "The strap plate and its channel.",
            },
          ],
        },
      },
      {
        id: "printing",
        label: "Making it",
        title: "Designed to be easy to print",
        text: "Every part has a flat side to print on, and the cutouts need no extra support material. That saves plastic, money and cleanup.",
        media: {
          kind: "shots",
          shots: [
            {
              src: `${bear}/cutouts/canister-holder.webp`,
              alt: "The can holder with its cutouts",
              caption: "The can holder. The cutouts save plastic.",
            },
            {
              src: `${bear}/cutouts/assembly-front.webp`,
              alt: "Both parts together",
              caption: "Both parts together.",
            },
          ],
        },
        detail: ["Printed in PLA", "Velcro straps fit it to any backpack shoulder strap"],
      },
      {
        id: "test",
        label: "Trying it",
        title: "We tried it on a real backpack",
        text: "We printed a prototype and took it outside on a backpack strap to test the release.",
        media: {
          kind: "shots",
          tall: true,
          shots: [
            {
              src: `${bear}/prototype-release-demo.png`,
              alt: "Pulling the can up and out of the mount",
              caption: "One pull upward releases it.",
              position: "50% 55%",
            },
            {
              src: `${bear}/prototype-dovetail-magnet.png`,
              alt: "The two halves apart, showing the joint and magnets",
              caption: "The two halves apart.",
              position: "50% 40%",
            },
            {
              src: `${bear}/prototype-strap-detail.png`,
              alt: "Velcro straps holding the can",
              caption: "Velcro straps hold the can.",
              position: "50% 60%",
            },
          ],
        },
      },
    ],
    outcome: {
      title: "Where else it could help",
      text: "The same mount could hold anything you need fast, like an inhaler or an EpiPen, or tools for emergency crews.",
    },
  },
];

export function getStory(slug: string): Story | undefined {
  return stories.find((story) => story.slug === slug);
}
