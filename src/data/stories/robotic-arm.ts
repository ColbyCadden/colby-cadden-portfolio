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
      "It has basically been a loop. Build it, watch it fail in a new way, fix that one thing, print again.",
    ],
  },
  steps: [
    {
      id: "v1",
      title: "First gripper prototype",
      text: "I wanted a gripper that grabs on its own, without me controlling every move. This one did, but its motor was so heavy that the gripper sagged, and it only sensed things held at the exact right angle.",
      media: {
        kind: "video",
        src: "/videos/robotic-arm/gripper-test.mp4",
        poster: `${img}/gripper-test-poster.jpg`,
        alt: "Testing the first gripper by hand",
      },
      more: {
        points: [
          "MS24 servo: strong, but too heavy for the gripper",
          "VL6180X distance sensor triggers the grip",
          "Driven by an Arduino Nano",
          "The sensor is time-of-flight: it times how long light takes to bounce back, which gives the distance",
          "Every part was modelled in Fusion 360 and printed in PLA",
          "What it showed me: too much weight, poor accuracy and loose fits between parts",
        ],
        pictures: [
          {
            src: `${img}/gripper-v1-assembled-front.png`,
            alt: "The assembled gripper",
            caption: "The assembled gripper.",
          },
          {
            src: `${img}/gripper-v1-exploded-nano.png`,
            alt: "Taken apart, with the Arduino Nano and gears",
            caption: "Taken apart, with the Arduino Nano and gears.",
          },
          {
            src: `${img}/gripper-v1-top-down.png`,
            alt: "From above, with the servo and linkage",
            caption: "From above, with the servo and linkage.",
          },
          {
            src: `${img}/gripper-v1-gear-closeup.png`,
            alt: "The gears beside the MS24 servo",
            caption: "The gears beside the MS24 servo.",
          },
        ],
      },
    },
    {
      id: "v2",
      title: "Lighter motor and new linkage",
      text: "I switched to a much lighter motor and redesigned the linkage. Now the fingers close straight together instead of pinching at an angle.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/gripper-v2-linkage.png`,
            alt: "Top view of the linkage, with gears and coloured links",
            caption: "Gears turn both links together, so the fingers stay parallel.",
          },
          {
            src: `${img}/gripper-v2-iso.png`,
            alt: "Version 2 gripper with its jaws open",
            caption: "Version 2.",
          },
        ],
      },
      more: {
        points: [
          "SG90 servo driving a rack and pinion with a four-bar linkage",
          "Triangular cutouts in the jaws to save weight",
          "The four-bar linkage keeps both jaws parallel, so they grip flat instead of pinching at the tips",
          "The gears give the small servo more leverage, so it needs less torque than the MS24 did",
          "The grip faces are serrated so objects don't slip",
        ],
        pictures: [
          {
            src: `${img}/gripper-v2-front.png`,
            alt: "The parallel jaws from the front",
            caption: "The parallel jaws from the front.",
          },
        ],
      },
    },
    {
      id: "v3",
      title: "Full arm with shoulder and elbow",
      text: "Next I gave it a shoulder and an elbow. The links are cross-braced so the arm doesn't bend under its own weight, and stronger motors carry the load.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/gripper-v3-arm-iso.png`,
            alt: "The full arm with shoulder, elbow and gripper",
            caption: "The full arm.",
          },
          {
            src: `${img}/gripper-v3-sensor-underside.png`,
            alt: "Underside of the gripper showing the blue sensor in the palm",
            caption: "The blue part is the sensor that triggers the grip.",
          },
        ],
      },
      more: {
        points: [
          "RDS3225 25 kg servos at the shoulder and elbow",
          "VL53L0X distance sensor in the palm",
          "Two joints, so two degrees of freedom: shoulder and elbow",
          "X-braced links stay stiff while using less material, which means less weight for the servos to lift",
          "U-shaped brackets hold the servos at each joint",
          "The code is C++, written with PlatformIO in VS Code",
        ],
        pictures: [
          {
            src: `${img}/gripper-v3-arm-front.png`,
            alt: "The arm from the front, with its large servos",
            caption: "The arm from the front, with its large servos.",
          },
          {
            src: `${img}/gripper-v3-gripper-iso.png`,
            alt: "The gripper, with its gears and serrated jaws",
            caption: "The gripper, with its gears and serrated jaws.",
          },
        ],
      },
    },
    {
      id: "v4",
      title: "Arm on a sliding rail",
      text: "Instead of being bolted to one spot, the whole arm rides along a track, so it can reach far more of the table. This is the one I'm proudest of.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/gripper-v4-arm-front.png`,
            alt: "The arm on its rail, from the front",
            caption: "The arm on its rail.",
          },
          {
            src: `${img}/gripper-v4-gripper-iso.png`,
            alt: "Close-up of the gripper with the rail behind it",
            caption: "The gripper up close.",
          },
          { src: `${img}/gripper-v4-arm-side.png`, alt: "The arm from the side", caption: "Side view." },
        ],
      },
      more: {
        points: [
          "Belt-driven rail with a stepper motor",
          "Same arm as version 3, with a refined gripper",
          "The rail adds a third direction of movement, on top of the shoulder and elbow",
          "The shoulder and elbow still use the 25 kg RDS3225 servos",
          "The palm sensor means the gripper only closes when something is actually there",
          "The base plate is engraved with the arm's name, TIMOTHY",
        ],
        pictures: [
          {
            src: `${img}/gripper-v4-arm-iso.png`,
            alt: "The full arm on its rail",
            caption: "The full arm on its rail.",
          },
          {
            src: `${img}/gripper-v4-sensor-closeup.png`,
            alt: "The palm sensor and linkage",
            caption: "The palm sensor and linkage.",
          },
        ],
      },
    },
  ],
  outcome: {
    title: "What's next",
    text: "It's still a prototype. After the next print I'll tune how close something has to be before it grabs, and tighten the fit of the jaws.",
  },
};
