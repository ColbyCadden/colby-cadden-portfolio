import type { Story } from "@/types/story";

const img = "/images/projects/waterborne-rescue-vessel";

export const waterborneRescueVessel: Story = {
  slug: "waterborne-rescue-vessel",
  title: "Waterborne Rescue Vessel",
  context: "ENGG 200 team design project",
  intro:
    "A remote-controlled boat with two hulls that had to carry a load, stay dry and steer around obstacles in a pool. I worked on the hull, the roof and the propulsion.",
  cover: {
    src: `${img}/hero-pool-navigation.png`,
    alt: "The boat steering around obstacles in a test pool",
    position: "60% 60%",
  },
  more: {
    text: [
      "The hull, roof, and propulsion were modelled in Fusion 360 and 3D printed for each iteration. The electronics run on a Raspberry Pi Pico programmed in Python, with Bluetooth remote control, servo actuation, and hand-soldered wiring for the motors and drivers.",
      "Every revision came back to the same question: will this still float, seal, and steer after we print it?",
    ],
  },
  steps: [
    {
      id: "pool",
      title: "Final pool test",
      text: "It had to carry a load, stay upright, keep its electronics dry and weave through obstacles. In the final test it steered through them with its load on board, and stayed dry the whole run.",
      media: {
        kind: "video",
        src: "/videos/waterborne-rescue-vessel/pool-run.mp4",
        poster: `${img}/pool-run-poster.jpg`,
        alt: "Driving it around the obstacles by remote",
      },
      more: {
        points: [
          "Two hulls spread the weight wide, so the boat is harder to tip than with one",
          "The motors connect straight to the propellers, so there are fewer parts between them",
          "It stayed level and stable with the load on board",
          "The controls run on a Raspberry Pi Pico programmed in Python, with a Bluetooth remote",
          "Left to fix: small motor alignment changes and tidier wiring",
        ],
      },
      below: [
        {
          src: `${img}/build-vessel-controller-top.png`,
          alt: "The finished boat with its controller",
          caption: "The finished boat and its controller.",
        },
        {
          src: `${img}/pool-run-close.png`,
          alt: "The boat in the pool with its propellers running",
          caption: "Propellers running.",
        },
        {
          src: `${img}/test-pool-obstacles.png`,
          alt: "The boat turning past floating obstacles",
          caption: "Turning past an obstacle.",
        },
      ],
    },
    {
      id: "team",
      title: "Building and testing it",
      text: "We printed, wired and soldered it in the makerspace. Then we lowered it into the pool to check that it floated before trusting it with the electronics.",
      media: {
        kind: "video",
        src: "/videos/waterborne-rescue-vessel/propeller-test.mp4",
        poster: `${img}/propeller-test-poster.jpg`,
        alt: "Spinning the propellers with the controller",
      },
      more: {
        points: [
          "The motors and drivers were wired and soldered by hand",
          "We ran the motors and propellers on the bench before putting the boat in water",
          "The float test came before the full electronics test, so a leak couldn't ruin them",
          "Sealing is built into the CAD: lips and wire tunnels instead of tape",
          "More outer layers in the print to stop leaks",
          "The electronics stayed dry through splash testing",
        ],
        pictures: [
          {
            src: `${img}/build-team-controller.png`,
            alt: "Wiring it up and testing the controller",
            caption: "Wiring it up and testing the controller.",
          },
          {
            src: `${img}/build-propulsion-bench-test.png`,
            alt: "Spinning the propellers on the bench",
            caption: "Spinning the propellers on the bench.",
          },
          {
            src: `${img}/build-handheld-prototype.png`,
            alt: "Checking the roof, switch and propellers",
            caption: "Checking the roof, switch and propellers.",
          },
          {
            src: `${img}/bluetooth-controller-front.jpg`,
            alt: "The Bluetooth controller we made",
            caption: "The Bluetooth controller we made.",
          },
        ],
      },
      below: [
        {
          src: `${img}/build-makerspace-team.png`,
          alt: "The team working on the boat in the makerspace",
          caption: "In the makerspace.",
        },
        {
          src: `${img}/test-buoyancy.png`,
          alt: "Lowering the boat into the pool",
          caption: "First float test.",
          position: "50% 40%",
        },
        {
          src: `${img}/build-propellers.png`,
          alt: "Three printed propeller designs",
          caption: "Three propellers we compared.",
          position: "50% 45%",
        },
      ],
    },
    {
      id: "versions",
      title: "Design versions",
      text: "It took four major versions to get a working boat. Each print showed us something the CAD had hidden.",
      media: {
        kind: "versions",
        versions: [
          {
            label: "V1",
            line: "The plan: two hulls side by side for stability.",
            shot: { src: `${img}/design-early-sketch.png`, alt: "First sketch of a boat with two hulls" },
          },
          {
            label: "V2",
            line: "The first hull we printed. It was too shallow for the load, with barely any room for wiring.",
            shot: { src: `${img}/v2-hull-isometric.png`, alt: "CAD model of the first hull" },
          },
          {
            label: "V3",
            line: "Deeper hulls and a sealed roof. It stayed dry, but the geared propellers weren't strong enough.",
            shot: { src: `${img}/with-roof.png`, alt: "CAD model with the roof on" },
          },
          {
            label: "V4",
            line: "No gears. The motors drive the propellers directly, and it handled the pool.",
            shot: { src: `${img}/build-vessel-controller-side.png`, alt: "The finished boat from the side" },
          },
        ],
      },
      more: {
        points: [
          "V1: each hull had a planned spot for the motors, the electronics got their own sealed compartment, and wire tunnels were in the CAD from the start",
          "V2: the twin-hull shape could be printed and put together, but shallow hulls push aside too little water to hold the load up",
          "V2: the motor pods had no room for wiring and drivers",
          "V3: deeper hulls floated better and left more room for the battery and motor drivers",
          "V3: the geared drive added moving parts without adding enough thrust for tight turns",
          "V4: direct drive, with the propellers moved further apart",
        ],
        pictures: [
          {
            src: `${img}/design-twin-hull-layout.png`,
            alt: "Early layout with notes on the hulls, motors and load",
            caption: "Planning the hulls, motors and load.",
          },
          {
            src: `${img}/design-compartment-plan.png`,
            alt: "The plan for the sealed electronics and motors",
            caption: "The plan for the sealed electronics and motors.",
          },
          {
            src: `${img}/v2-fusion-views.png`,
            alt: "The first hull from several angles",
            caption: "The first hull from several angles.",
          },
          {
            src: `${img}/v2-compartment-plan.png`,
            alt: "Where the load, motors and electronics were meant to go",
            caption: "Where the load, motors and electronics were meant to go.",
          },
          {
            src: `${img}/build-electronics-wiring.png`,
            alt: "Motors, driver and battery wired up on a printed base",
            caption: "Fitting in the motors and battery.",
            position: "50% 60%",
          },
          {
            src: `${img}/test-v7-bench-prototype.png`,
            alt: "Red and white prototype on the workbench",
            caption: "V3 on the bench.",
          },
          {
            src: `${img}/rear-45.png`,
            alt: "V3 from behind, with roof and propellers",
            caption: "V3 from behind, with roof and propellers.",
          },
          {
            src: `${img}/top-view.png`,
            alt: "The layout from above",
            caption: "The layout from above.",
          },
          {
            src: `${img}/build-geared-propulsion.png`,
            alt: "Printed gears and propellers",
            caption: "The geared drive we later dropped.",
            position: "50% 30%",
          },
          {
            src: `${img}/gear-propulsion.png`,
            alt: "The geared drive in CAD",
            caption: "The geared drive in CAD.",
          },
          {
            src: `${img}/design-propeller-cad.png`,
            alt: "Propeller shapes compared in CAD",
            caption: "Propeller shapes compared in CAD.",
          },
          {
            src: `${img}/design-v7-three-view.png`,
            alt: "The hull, roof and propellers from three sides",
            caption: "The hull, roof and propellers from three sides.",
          },
        ],
      },
    },
  ],
};
