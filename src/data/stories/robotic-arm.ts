import type { Story } from "@/types/story";

const img = "/images/projects/robotic-arm";

export const roboticArm: Story = {
  slug: "robotic-arm",
  title: "Sensor-Activated Robotic Arm",
  context: "Personal project",
  intro:
    "A 3D printed robotic arm I've been building in my own time. A distance sensor in the palm tells the gripper when to close, so it can grab something on its own.",
  cover: {
    src: `${img}/gripper-v4-arm-iso.png`,
    alt: "Render of the robot arm standing on its rail",
  },
  more: {
    text: [
      "Every part is modelled in Fusion 360 and 3D printed in PLA. The control code is written in C++ with PlatformIO in VS Code and runs on an ESP32 and an Arduino Nano, with a time-of-flight distance sensor triggering the gripper and servos driving each joint.",
    ],
  },
  steps: [
    {
      id: "grip",
      title: "How it grabs",
      text: "A distance sensor in the palm tells the gripper when something is close enough, and it closes on its own. The clip is my first gripper prototype, before it had an arm.",
      media: {
        kind: "video",
        src: "/videos/robotic-arm/gripper-test.mp4",
        poster: `${img}/gripper-test-poster.jpg`,
        alt: "Testing the first gripper by hand",
      },
      more: {
        points: [
          "The sensor is time-of-flight: it times how long light takes to bounce back, which gives the distance",
          "VL6180X sensor on the first gripper, VL53L0X in the palm from version 3",
          "The gripper only closes when something is actually there",
          "A four-bar linkage keeps both jaws parallel, so they grip flat instead of pinching at the tips",
          "The gears give the small servo more leverage, so it needs less torque",
          "The grip faces are serrated so objects don't slip",
        ],
        pictures: [
          {
            src: `${img}/gripper-v2-linkage.png`,
            alt: "Top view of the linkage, with gears and coloured links",
            caption: "Gears turn both links together, so the jaws stay parallel.",
          },
          {
            src: `${img}/gripper-v3-sensor-underside.png`,
            alt: "Underside of the gripper showing the blue sensor in the palm",
            caption: "The blue part is the sensor that triggers the grip.",
          },
          {
            src: `${img}/gripper-v3-gripper-iso.png`,
            alt: "The gripper, with its gears and serrated jaws",
            caption: "The gears and serrated jaws.",
          },
          {
            src: `${img}/gripper-v1-gear-closeup.png`,
            alt: "The gears beside the MS24 servo",
            caption: "The first gripper's gears, beside its heavy MS24 servo.",
          },
        ],
      },
      below: [
        {
          video: "/videos/robotic-arm/gripper-moving.mp4",
          src: `${img}/gripper-moving-poster.jpg`,
          alt: "A blue printed gripper opening and closing as keys are pressed on a laptop",
          caption: "Moving the printed gripper from my laptop, with the signals coming up on screen.",
        },
        {
          video: "/videos/robotic-arm/sensor-test.mp4",
          src: `${img}/sensor-test-poster.jpg`,
          alt: "A hand moving over a distance sensor while a red servo turns",
          caption: "Testing the sensor and a servo on my desk. The servo follows my hand.",
        },
        {
          video: "/videos/robotic-arm/motion-study.mp4",
          src: `${img}/motion-study-poster.jpg`,
          alt: "The arm bending and gripping in a Fusion 360 motion study",
          caption: "Working out how the arm should move in Fusion 360.",
        },
      ],
    },
    {
      id: "arm",
      title: "Arm on a sliding rail",
      text: "This is the current version, and the one I'm proudest of. Instead of being bolted to one spot, the whole arm rides along a track, so it can reach far more of the table.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/gripper-v4-arm-front.png`,
            alt: "The arm on its rail, from the front",
            caption: "The arm on its rail.",
          },
        ],
      },
      more: {
        points: [
          "Belt-driven rail with a stepper motor",
          "The rail adds a third direction of movement, on top of the shoulder and elbow",
          "RDS3225 25 kg servos at the shoulder and elbow",
          "X-braced links stay stiff while using less material, which means less weight for the servos to lift",
          "U-shaped brackets hold the servos at each joint",
          "The code is C++, written with PlatformIO in VS Code",
          "The base plate is engraved with the arm's name, TIMOTHY",
        ],
      },
      below: [
        {
          src: `${img}/gripper-v4-gripper-iso.png`,
          alt: "Close-up of the gripper with the rail behind it",
          caption: "The gripper up close.",
        },
        {
          src: `${img}/gripper-v4-arm-side.png`,
          alt: "The arm from the side",
          caption: "Side view.",
        },
        {
          src: `${img}/gripper-v4-sensor-closeup.png`,
          alt: "The palm sensor and linkage",
          caption: "The palm sensor and linkage.",
        },
      ],
    },
    {
      id: "versions",
      title: "Design versions",
      text: "It has basically been a loop. Build it, watch it fail in a new way, fix that one thing, print again.",
      media: {
        kind: "versions",
        versions: [
          {
            label: "V1",
            line: "A gripper that closed on its own, but its motor was so heavy that it sagged.",
            shot: { src: `${img}/gripper-v1-assembled-front.png`, alt: "Version 1, the first gripper" },
          },
          {
            label: "V2",
            line: "A much lighter motor, and jaws that close straight together.",
            shot: { src: `${img}/gripper-v2-iso.png`, alt: "Version 2 gripper with its jaws open" },
          },
          {
            label: "V3",
            line: "A shoulder and an elbow, with stronger motors to carry the load.",
            shot: { src: `${img}/gripper-v3-arm-iso.png`, alt: "Version 3, the full arm" },
          },
          {
            label: "V4",
            line: "The same arm on a sliding rail, with a refined gripper.",
            shot: { src: `${img}/gripper-v4-arm-iso.png`, alt: "Version 4, the arm on its rail" },
          },
        ],
      },
      more: {
        points: [
          "V1: MS24 servo, VL6180X sensor and an Arduino Nano. Too much weight, poor accuracy and loose fits, and it only sensed things held at the exact right angle",
          "V2: SG90 servo driving a rack and pinion with a four-bar linkage. Triangular cutouts in the jaws save weight",
          "V3: shoulder and elbow joints, cross-braced links so the arm doesn't bend under its own weight, and 25 kg servos",
          "V4: the arm from version 3 on a belt-driven rail, so it isn't fixed to one spot",
          "Every part was modelled in Fusion 360 and printed in PLA",
        ],
        pictures: [
          {
            src: `${img}/gripper-v1-exploded-nano.png`,
            alt: "V1 taken apart, with the Arduino Nano and gears",
            caption: "V1 taken apart, with the Arduino Nano and gears.",
          },
          {
            src: `${img}/gripper-v1-top-down.png`,
            alt: "V1 from above, with the servo and linkage",
            caption: "V1 from above, with the servo and linkage.",
          },
          {
            src: `${img}/gripper-v2-front.png`,
            alt: "The parallel jaws of V2 from the front",
            caption: "V2's parallel jaws from the front.",
          },
          {
            src: `${img}/gripper-v3-arm-front.png`,
            alt: "V3 from the front, with its large servos",
            caption: "V3 from the front, with its large servos.",
          },
        ],
      },
    },
  ],
};
