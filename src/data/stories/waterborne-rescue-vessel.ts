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
      id: "plan",
      title: "Requirements and hull layout",
      text: "The boat had to carry a load, stay upright, keep its electronics dry and weave through obstacles. We chose two hulls side by side for stability, and planned where everything would go before printing.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/design-early-sketch.png`,
            alt: "Hand-drawn sketch of a boat with two hulls",
            caption: "The first sketch.",
          },
          {
            src: `${img}/design-twin-hull-layout.png`,
            alt: "Early layout with notes on the hulls, motors and load",
            caption: "Planning the hulls, motors and load.",
          },
        ],
      },
      more: {
        points: [
          "Two hulls spread the weight wide, so the boat is harder to tip than with one",
          "Each hull had a planned spot for the motors, and the electronics got their own sealed compartment",
          "Wire tunnels were drawn into the CAD from the start",
          "Still a guess at this point: whether it would really float with the load on board",
        ],
        pictures: [
          {
            src: `${img}/design-compartment-plan.png`,
            alt: "The plan for the sealed electronics and motors",
            caption: "The plan for the sealed electronics and motors.",
          },
          {
            src: `${img}/design-propeller-cad.png`,
            alt: "Propeller shapes compared in CAD",
            caption: "Propeller shapes compared in CAD.",
          },
        ],
      },
    },
    {
      id: "first",
      title: "First hull prototype",
      text: "It proved we could print the shape, but the hulls were too shallow for the load and there was barely room for the wiring.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/v2-hull-isometric.png`,
            alt: "CAD model of the first hull",
            caption: "The first hull we printed.",
          },
          {
            src: `${img}/build-electronics-wiring.png`,
            alt: "Motors, driver and battery wired up on a printed base",
            caption: "Fitting in the motors and battery.",
            position: "50% 60%",
          },
        ],
      },
      more: {
        points: [
          "What worked: the twin-hull shape could be printed and put together",
          "What didn't: low buoyancy, because shallow hulls push aside too little water to hold the load up",
          "The motor pods had no room for wiring and drivers",
          "The lesson: treat the first print as a test, because it shows space problems that CAD hides",
        ],
        pictures: [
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
        ],
      },
    },
    {
      id: "redesign",
      title: "Deeper hulls and a sealed roof",
      text: "Deeper hulls floated better, and a new roof with a sealing lip kept the electronics dry when we splashed it. The geared propellers still weren't strong enough.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/test-v7-bench-prototype.png`,
            alt: "Red and white prototype on the workbench",
            caption: "The redesign on the bench.",
          },
          {
            src: `${img}/with-roof.png`,
            alt: "CAD model with the roof on",
            caption: "The roof, with a pocket for the load.",
          },
          {
            src: `${img}/build-geared-propulsion.png`,
            alt: "Printed gears and propellers",
            caption: "The geared drive we later dropped.",
            position: "50% 30%",
          },
        ],
      },
      more: {
        points: [
          "Sealing built into the CAD: lips and wire tunnels instead of tape",
          "More outer layers in the print to stop leaks",
          "Deeper hulls also left more room inside for the battery and motor drivers",
          "The electronics stayed dry through splash testing",
          "The geared drive added moving parts without adding enough thrust for tight turns",
        ],
        pictures: [
          {
            src: `${img}/rear-45.png`,
            alt: "The redesign from behind, with roof and propellers",
            caption: "The redesign from behind, with roof and propellers.",
          },
          { src: `${img}/top-view.png`, alt: "The layout from above", caption: "The layout from above." },
          {
            src: `${img}/gear-propulsion.png`,
            alt: "The geared drive in CAD",
            caption: "The geared drive in CAD.",
          },
          {
            src: `${img}/build-handheld-prototype.png`,
            alt: "Checking the roof, switch and propellers",
            caption: "Checking the roof, switch and propellers.",
          },
        ],
      },
    },
    {
      id: "team",
      title: "Assembly and float test",
      text: "We printed, wired and soldered it in the makerspace, then lowered it into the pool to check that it floated before trusting it with the electronics.",
      media: {
        kind: "shots",
        shots: [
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
      more: {
        points: [
          "The controls run on a Raspberry Pi Pico programmed in Python, with a Bluetooth remote",
          "The motors and drivers were wired and soldered by hand",
          "We ran the motors and propellers on the bench before putting the boat in water",
          "The float test came before the full electronics test, so a leak couldn't ruin them",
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
        ],
      },
    },
    {
      id: "pool",
      title: "Final pool test",
      text: "We dropped the gears and connected the motors straight to the propellers. It steered through the obstacles with its load on board, and stayed dry the whole run.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/test-pool-obstacles.png`,
            alt: "The boat turning past floating obstacles",
            caption: "Turning past an obstacle.",
          },
          {
            src: `${img}/pool-run-close.png`,
            alt: "The boat in the pool with its propellers running",
            caption: "Propellers running.",
          },
          {
            src: `${img}/build-vessel-controller-top.png`,
            alt: "The finished boat with its controller",
            caption: "The finished boat and its controller.",
          },
        ],
      },
      more: {
        points: [
          "Direct drive means fewer parts between the motor and the propeller",
          "The propellers were also moved further apart",
          "It stayed level and stable with the load on board",
          "Left to fix: small motor alignment changes and tidier wiring",
        ],
        pictures: [
          {
            src: `${img}/bluetooth-controller-front.jpg`,
            alt: "The Bluetooth controller we made",
            caption: "The Bluetooth controller we made.",
          },
          {
            src: `${img}/build-vessel-controller-side.png`,
            alt: "The finished boat from the side",
            caption: "The finished boat from the side.",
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
  outcome: {
    title: "Outcome",
    text: "A working boat after four major versions. The wiring still needed tidying, and the motors needed small alignment fixes.",
  },
};
