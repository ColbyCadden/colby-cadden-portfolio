import type { Story } from "@/types/story";

const img = "/images/projects/ssrt-claw";

export const ssrtClaw: Story = {
  slug: "ssrt-claw",
  title: "Space Rover End Effector",
  context: "Schulich Space Rover Team",
  intro:
    "A linear rail system and mitre gearbox end effector for our school's Space Rover Team. We're preparing for the Canadian International Rover Challenge in 2027.",
  cover: {
    src: `${img}/cutouts/v4-iso.webp`,
    alt: "Render of the claw, black body with two red fingers",
  },
  more: {
    text: [
      "I'm on the claw team. I've modelled all the parts and assemblies in SolidWorks and prototyped on a 3D printer.",
      "This design focuses on lightweight, printed parts, and TPU claws to allow for a wide range of applications. As I continue with this project, I plan on working with the entire Mech Arm assembly, and running FEA on the rest of the claw to ensure the design specs meet competition requirements.",
    ],
  },
  steps: [
    {
      id: "apart",
      title: "How the claw opens and closes",
      text: "A small motor turns a long screw. As the screw turns, one finger slides along the rail to open or close the claw, and the other stays still.",
      media: { kind: "explode" },
      more: {
        points: [
          "NEMA 14 stepper motor with 1:1 mitre gears, so the motor doesn't stick out the end",
          '3/8"-12 Acme lead screw with a bearing at each end',
          "Two nuts instead of one, so the jaw wobbles less",
          "The mitre gears turn the drive 90 degrees. At 1:1, the screw spins at the same speed as the motor",
          "The screw size means 3/8 inch across with 12 threads per inch. Acme threads are made for moving loads, not just fastening",
          "The motor and gears sit in a closed housing with a lid. In version 3 they were out in the open",
          "Metal L-brackets tie the housing to the rail",
        ],
        pictures: [
          {
            src: `${img}/v4-section-drive.jpg`,
            alt: "Cut in half: motor on the left, screw along the bottom, moving jaw in the middle",
            caption: "Cut in half: motor on the left, screw along the bottom, moving jaw in the middle.",
            fit: "whole",
          },
          {
            src: `${img}/v4-section-motor.jpg`,
            alt: "The corner where the motor meets the screw",
            caption: "The corner where the motor meets the screw.",
          },
          {
            src: `${img}/v4-section-nuts.jpg`,
            alt: "The two nuts on the screw",
            caption: "The two nuts on the screw.",
          },
          {
            src: `${img}/v4-housing-open.jpg`,
            alt: "The housing with its lid off",
            caption: "The housing with its lid off.",
          },
        ],
      },
    },
    {
      id: "rail",
      title: "Custom ball-bearing rail",
      text: "A store-bought rail cost too much for our budget. So I made one: 96 steel balls roll in loops inside printed plastic. The orange ones carry the load, and the silver ones roll back around to the start.",
      media: { kind: "carriage" },
      more: {
        points: [
          "Four loops of 24 balls, each 4 mm, in a 4.24 mm groove",
          "The rail and carriage never touch: 0.5 mm of clearance",
          "60 mm long, down from 70 mm, with 13% less plastic",
          "In each loop, 40 mm is carrying load. A 3.4 mm turn at each end sends the balls back around",
          "Each ball has a 0.12 mm gap around it, and each loop has a little spare room so the balls don't jam",
          "Which rows carry the load depends on the push. Tipping is the hardest case, because the finger is tall",
        ],
        pictures: [
          {
            src: `${img}/carriage/03-ball-in-groove.png`,
            alt: "One ball between the rail and carriage grooves",
            caption: "One ball between the rail and carriage grooves.",
          },
          {
            src: `${img}/carriage/04-ball-loop.png`,
            alt: "One full lap of a loop, seen from above",
            caption: "One full lap of a loop, seen from above.",
          },
          {
            src: `${img}/carriage/05-exploded.png`,
            alt: "Carriage off the rail with one end cap pulled away",
            caption: "Carriage off the rail with one end cap pulled away.",
          },
          {
            src: `${img}/carriage/06-which-rows-work.png`,
            alt: "Which rows take the load for each kind of push",
            caption: "Which rows take the load for each kind of push.",
          },
        ],
      },
    },
    {
      id: "job",
      title: "What the claw has to do",
      text: "We won't know what the rover has to pick up until we get there. So I aimed for something simple: it opens about 90 mm, is designed for 2.5 kg, and has soft fingers that bend around whatever they grab.",
      media: {
        kind: "pictures",
        layout: "lead",
        shots: [
          {
            src: `${img}/cutouts/v4-hero.webp`,
            alt: "The claw from above with both fingers pointing down",
            caption: "Version 4, the current design.",
          },
          {
            src: `${img}/cutouts/v4-underside.webp`,
            alt: "The claw from behind, showing the rail and lead screw",
            caption: "From behind, with the rail it slides on.",
          },
          {
            src: `${img}/v4-section-full.jpg`,
            alt: "The claw cut in half and seen from above, with the ribs inside both fingers showing",
            caption: "Cut in half, to show the ribs that let the fingers bend.",
          },
        ],
      },
      more: {
        points: [
          "Competition: Canadian International Rover Challenge (CIRC) 2027",
          "Budget: the whole claw has to come in under about $400",
          "Fingers printed in TPU, each on a dovetail so they can be swapped",
          "Ribs inside each finger let it bend around whatever it grabs, instead of only touching at one point",
          "The finger went from 140 mm long in version 1 to 112 mm in version 2",
          "The 2.5 kg load is a design target. Only the finger has been simulated so far, and no real weight has been hung on it yet",
        ],
        pictures: [
          {
            src: `${img}/sketch-01-drive-ideas.jpg`,
            alt: "First notes on how the motor turns the screw and how the jaw moves",
            caption: "First notes on how the motor turns the screw and how the jaw moves.",
          },
          {
            src: `${img}/sketch-03-mounts-and-housing.jpg`,
            alt: "Finger mounts and motor housing, drawn right on top of the CAD",
            caption: "Finger mounts and motor housing, drawn right on top of the CAD.",
          },
          {
            src: `${img}/v1-side.jpg`,
            alt: "The ribbed finger in version 1",
            caption: "The ribbed finger in version 1.",
          },
          {
            src: `${img}/v4-technical-iso.jpg`,
            alt: "Version 4. Grey-blue parts are printed, silver ones are bought",
            caption: "Version 4. Grey-blue parts are printed, silver ones are bought.",
          },
        ],
      },
    },
    {
      id: "print",
      title: "Print and testing",
      text: "I printed version 3 and pushed on it from every angle I could, and the balls kept rolling. The weak spot was the piece that joins the finger to the rail, so I redesigned it. Then I ran the finger in simulation. No real weight has been hung on it yet.",
      media: {
        kind: "pictures",
        layout: "even",
        shots: [
          {
            src: `${img}/v3-print-carriage.jpg`,
            alt: "White 3D printed rail with the carriage and moving piece on it",
            caption: "Printed rail, carriage and moving piece. No finger or screw on it here.",
            position: "42% 60%",
          },
          {
            src: `${img}/v4-print-finger.jpg`,
            alt: "Black ribbed V4 finger printed in TPU, bending in a hand",
            caption: "A V4 finger printed in TPU. Push on the flat side and it curls.",
          },
          {
            src: `${img}/fea/fea-real-vs-simulated.png`,
            alt: "Photo of the printed TPU finger bent by hand, above a simulation of the same finger bending the same way under a 49 N squeeze",
            caption: "My hand on top, simulation below. The ribs fold into the same S shape.",
          },
          {
            src: `${img}/fea/fea-solidworks.jpg`,
            alt: "SolidWorks displacement plot of the TPU finger with 49 N on the middle, peaking at 22 mm",
            caption:
              "SolidWorks FEA with 49 N on the middle. That's the squeeze for 2.5 kg with a safety factor of 2. It moves 22 mm.",
          },
          {
            src: `${img}/fea/fea-two-grips.png`,
            alt: "Two simulated fingers, one squeezed in the middle with the tip curling over, one squeezed at the tip and leaning back",
            caption: "Same force, two spots. The middle bends more than the tip.",
          },
          {
            src: `${img}/fea/fea-weight-map.png`,
            alt: "Simulated weight limits at eight heights on the finger for 20, 40 and 60 mm wide objects, from 0.9 to 3.0 kg",
            caption:
              "Weight limits by grip height. The small motor caps it at 3 kg. Dusty objects drop that to 1.8 kg.",
          },
        ],
      },
      more: {
        points: [
          "Printed for this test: the rail, the carriage and the moving piece",
          "Loaded by hand from every angle I could. The ball loop held up each time",
          "What failed: the joint where the moving piece meets the finger was too weak",
          "What changed in version 4: a stronger joint, a shorter carriage and a smoother turn inside the ball loop",
          "One version 4 finger is printed in TPU so far",
          "The simulation is the finger only, not the whole claw. The TPU stiffness is assumed (solid 95A, 26 MPa), not measured",
          "In SolidWorks, 49 N on the middle moves the finger 22.2 mm. The same force at the tip moves it 15.6 mm",
          "The weight limits at eight heights were run in CalculiX, which matched SolidWorks within 3%",
          "Those limits use a safety factor of 2, friction of 0.5 and an estimated 60 N clamp from the NEMA 14. At a friction of 0.3, the 3.0 kg limit drops to 1.8 kg",
          "I didn't measure how hard I was pushing in the photo, so it only compares the shape",
        ],
        pictures: [
          {
            src: `${img}/sketch-02-ball-grooves.jpg`,
            alt: "Working out how the balls sit. Rail in black, carriage in purple, balls in blue",
            caption: "Working out how the balls sit. Rail in black, carriage in purple, balls in blue.",
          },
          {
            src: `${img}/v3-drive-closeup.jpg`,
            alt: "The version 3 motor and gears, before they had a housing",
            caption: "The version 3 motor and gears, before they had a housing.",
          },
        ],
      },
    },
    {
      id: "versions",
      title: "Design versions",
      text: "Each one fixes what was wrong with the one before.",
      media: {
        kind: "versions",
        versions: [
          {
            label: "V1",
            line: "One finger on a store-bought rail. It worked on screen, but the rail was too expensive.",
            shot: { src: `${img}/cutouts/v1-iso.webp`, alt: "Version 1, one finger on a bought rail" },
          },
          {
            label: "V2",
            line: "My own printed rail and carriage, running on steel balls.",
            shot: { src: `${img}/cutouts/v2-iso.webp`, alt: "Version 2 on the printed rail" },
          },
          {
            label: "V3",
            line: "Added the motor and gears, and printed it for the first time.",
            shot: { src: `${img}/cutouts/v3-iso.webp`, alt: "Version 3 with its motor and gears showing" },
          },
          {
            label: "V4",
            line: "Two fingers, a stronger joint, and a closed housing for the motor.",
            shot: { src: `${img}/cutouts/v4-iso.webp`, alt: "Version 4 in black and red" },
          },
        ],
      },
      more: {
        points: [
          "V1: McMaster-Carr rail, one 140 mm finger and a lead screw with no motor. I printed a small copy to check how the parts fit",
          "V2: my own 180 mm printed rail, with 4 mm chrome steel balls in four loops. Still nothing turning the screw",
          "V3: stepper motor and 1:1 mitre gears added. The ball loop worked, but the finger joint was weak and the gears were exposed",
          "V4: nearly every part redrawn, with two swappable fingers, a closed housing and a bearing at each end of the screw",
        ],
        pictures: [
          { src: `${img}/v1-exploded.jpg`, alt: "V1 taken apart", caption: "V1 taken apart." },
          { src: `${img}/v2-exploded.jpg`, alt: "V2 taken apart", caption: "V2 taken apart." },
          {
            src: `${img}/v2-carriage-exploded.jpg`,
            alt: "The V2 carriage with both end caps off",
            caption: "The V2 carriage with both end caps off.",
          },
          {
            src: `${img}/v4-moving-jaw.jpg`,
            alt: "Close-up of the redesigned moving jaw in V4",
            caption: "The stronger joint in V4.",
          },
        ],
      },
    },
  ],
};
