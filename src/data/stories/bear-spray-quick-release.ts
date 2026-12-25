import type { Story } from "@/types/story";

const img = "/images/projects/bear-spray-quick-release";

export const bearSprayQuickRelease: Story = {
  slug: "bear-spray-quick-release",
  title: "Quick-Release Bear Spray Holder",
  context: "ENME 101 team project",
  intro:
    "A quick-release mechanism designed in our ENME 101 rapid design competition (Febreze canister used in place of bear spray).",
  cover: {
    src: `${img}/prototype-backpack-front.png`,
    alt: "The holder and canister on a backpack strap",
    position: "50% 45%",
  },
  more: {
    text: [
      "We modelled the holder in SolidWorks and printed the prototype in PLA, designing each part to print without supports. The mount attaches to a shoulder strap with Velcro and releases through a dovetail joint.",
      "I worked with Tyson, Daniel and Bennett. My part was the mechanical design, CAD and prototyping.",
    ],
  },
  steps: [
    {
      id: "test",
      title: "Testing on a backpack",
      text: "We printed a prototype and took it outside on a backpack strap to test the release.",
      media: {
        kind: "shots",
        tall: true,
        shots: [
          {
            src: `${img}/prototype-release-demo.png`,
            alt: "Pulling the can up and out of the mount",
            caption: "One pull upward releases it.",
            position: "50% 55%",
          },
          {
            src: `${img}/prototype-dovetail-magnet.png`,
            alt: "The two halves apart, showing the joint and magnets",
            caption: "The two halves apart.",
            position: "50% 40%",
          },
          {
            src: `${img}/prototype-strap-detail.png`,
            alt: "Velcro straps holding the can",
            caption: "Velcro straps hold the can.",
            position: "50% 60%",
          },
        ],
      },
      more: {
        points: [
          "The prototype was printed in PLA and tried outdoors on a backpack strap",
          "One upward pull releases the can, with no zipper or clip to open",
          "For a production version: stronger magnets and tougher materials than PLA",
        ],
        pictures: [
          {
            src: `${img}/prototype-closeup.png`,
            alt: "The can seated in the mount",
            caption: "The can seated in the mount.",
            position: "50% 30%",
          },
          {
            src: `${img}/prototype-backpack-front.png`,
            alt: "On the backpack, from the front",
            caption: "On the backpack, from the front.",
          },
        ],
      },
    },
    {
      id: "idea",
      title: "Quick-release mechanism",
      text: "One half straps to your backpack and the other holds the can. They slide together, and magnets keep them in place until you pull.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/cutouts/assembly-iso.webp`,
            alt: "CAD model, red strap plate locked onto the grey can holder",
            caption: "Red goes on the strap, grey holds the can.",
          },
          {
            src: `${img}/cutouts/dovetail-section.webp`,
            alt: "The joint cut in half, showing how the two parts lock",
            caption: "The joint cut in half. This shape is called a dovetail.",
          },
          {
            src: `${img}/cutouts/mounting-base.webp`,
            alt: "The strap plate on its own",
            caption: "The strap plate and its channel.",
          },
        ],
      },
      more: {
        points: [
          "A dovetail is wider at the inside than at the opening, so the parts can slide along it but can't pull straight apart",
          "Magnets built into the parts keep the joint seated while you walk",
          "Pulling upward beats the magnets and slides the can free",
          "We also prototyped clips that could work alongside the magnets later",
        ],
        pictures: [
          {
            src: `${img}/cutouts/assembly-front.webp`,
            alt: "Both parts locked together, from the front",
            caption: "Both parts locked together, from the front.",
          },
          {
            src: `${img}/prototype-dovetail-magnet.png`,
            alt: "The real joint and its magnets",
            caption: "The real joint and its magnets.",
            position: "50% 40%",
          },
        ],
      },
    },
    {
      id: "printing",
      title: "Design for 3D printing",
      text: "Every part has a flat side to print on, and the cutouts need no extra support material. That saves plastic, money and cleanup.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/cutouts/canister-holder.webp`,
            alt: "The can holder with its cutouts",
            caption: "The can holder. The cutouts save plastic.",
          },
          {
            src: `${img}/cutouts/assembly-front.webp`,
            alt: "Both parts together",
            caption: "Both parts together.",
          },
        ],
      },
      more: {
        points: [
          "Printed in PLA",
          "Velcro straps fit it to any backpack shoulder strap",
          "Each part has at least one flat face that sits on the printer bed",
          "The cutouts are triangles, so the printer can bridge them without support material underneath",
          "Less support means less plastic and less cleanup after printing",
        ],
        pictures: [
          {
            src: `${img}/cutouts/mounting-base.webp`,
            alt: "The strap plate, with its strap slots",
            caption: "The strap plate, with its strap slots.",
          },
          {
            src: `${img}/prototype-strap-detail.png`,
            alt: "The printed part with its Velcro",
            caption: "The printed part with its Velcro.",
            position: "50% 60%",
          },
        ],
      },
    },
    {
      id: "problem",
      title: "Why quick access matters",
      text: "A bear can run 50 km/h, so you may only have seconds. Most holders use zippers or clips that are slow to open, and many hikers keep the can in a side pocket they can't reach in a hurry.",
      media: {
        kind: "shots",
        tall: true,
        shots: [
          {
            src: `${img}/prototype-closeup.png`,
            alt: "The can held at chest height on a backpack strap",
            caption: "Our holder keeps the can at chest height.",
            position: "50% 30%",
          },
          {
            src: `${img}/prototype-backpack-front.png`,
            alt: "The holder on a backpack strap from the front",
            caption: "On the strap.",
            position: "50% 50%",
          },
        ],
      },
      more: {
        points: [
          "At 50 km/h, a bear covers about 14 metres every second",
          "Carabiners also let the can swing around while you hike",
          "What we needed: fast to grab from the shoulder strap, but still secure during normal walking",
        ],
        pictures: [
          {
            src: `${img}/prototype-worn-hero.png`,
            alt: "Worn at chest height",
            caption: "Worn at chest height.",
            position: "50% 28%",
          },
          {
            src: `${img}/prototype-backpack-side.png`,
            alt: "From the side",
            caption: "From the side.",
            position: "50% 45%",
          },
        ],
      },
    },
  ],
  outcome: {
    title: "Other uses",
    text: "The same mount could hold anything you need fast, like an inhaler or an EpiPen, or tools for emergency crews. A final version would get stronger magnets and better materials.",
  },
};
