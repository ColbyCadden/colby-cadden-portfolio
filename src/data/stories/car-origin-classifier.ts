import type { Story } from "@/types/story";

const img = "/images/projects/car-origin-classifier";

export const carOriginClassifier: Story = {
  slug: "car-origin-classifier",
  title: "Machine Learning kNN Classifier",
  context: "ENDG 319 team research project",
  intro:
    "Our team wanted to know if a car's specs can tell you where it's from. I worked on the data analysis and model tuning, and our final model got 71.4% of the test cars right.",
  cover: {
    src: `${img}/weight-vs-mpg.png`,
    alt: "Chart of 392 cars by weight and fuel efficiency, coloured by where they come from",
    fit: "whole",
  },
  more: {
    text: [
      "There were four of us. We trained a k-nearest neighbours (kNN) model on 392 cars from 1970 to 1982 to predict USA, Europe or Japan from four measurements.",
      "We worked in Python and Jupyter, using pandas to clean the data, Matplotlib and seaborn to plot it, and scikit-learn to scale the data, train the model, and evaluate it.",
    ],
  },
  steps: [
    {
      id: "how",
      title: "How the model works",
      text: "To guess where a car is from, the model finds the four cars most like it and lets them vote. Tap any car to try it.",
      media: { kind: "neighbours" },
      more: {
        points: [
          "The method is called k-nearest neighbours (kNN), here with k = 4",
          "It compares fuel efficiency, horsepower, weight and acceleration",
          "All four are scaled first. Otherwise weight, in the thousands, would drown out the rest",
          "Data: 392 cars from 1970 to 1982, from the public UCI Auto MPG dataset",
          "Of those cars, 245 are from the USA, 79 from Japan and 68 from Europe",
          "294 cars were used for training, and 98 were held back for testing",
        ],
        pictures: [
          {
            src: `${img}/weight-vs-mpg.png`,
            alt: "All 392 cars by weight and fuel efficiency. The heavy ones are nearly all American",
            caption: "All 392 cars by weight and fuel efficiency. The heavy ones are nearly all American.",
            fit: "whole",
          },
        ],
      },
    },
    {
      id: "tuning",
      title: "Choosing the model settings",
      text: "We tried 60 different settings. One got 100% on the cars it had studied, because it had simply memorized them. We threw it out and picked the one that did best on cars it had never seen.",
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/k-sweep.png`,
            alt: "Accuracy for each setting. The gap between the lines on the left is the model memorizing.",
            caption: "Purple is cars it studied, yellow is new cars. A big gap means it's memorizing.",
            fit: "whole",
          },
        ],
      },
      more: {
        points: [
          "k from 1 to 30, with two ways of scaling the data",
          "Chosen: k = 4 with StandardScaler",
          "k = 1 was the overfit one",
          "k is how many similar cars get a vote. With k = 1, each training car simply matches itself",
          "StandardScaler puts every measurement on the same scale, using its average and spread. The other method, MinMaxScaler, squeezes each one between 0 and 1",
          "30 values of k with 2 scaling methods makes the 60 models",
        ],
      },
    },
    {
      id: "result",
      title: "Results: 71.4% accuracy",
      text: 'Always guessing "USA" would get 58.2%. American cars were easy to spot at 88%, because they were big and heavy. Small European and Japanese cars look alike on paper, so it mixed those up.',
      media: {
        kind: "shots",
        shots: [
          {
            src: `${img}/confusion-matrix.png`,
            alt: "Table of predictions for the 98 test cars. USA 50 right, 6 called Europe, 1 Japan. Europe 12 right, 8 called USA, 4 Japan. Japan 8 right, 4 called USA, 5 Europe.",
            caption: "Each row is where the cars are really from. The diagonal is what it got right.",
            fit: "whole",
          },
          {
            src: `${img}/pairplot.png`,
            alt: "Every pair of measurements plotted against each other",
            caption: "Every measurement against every other.",
            fit: "whole",
          },
        ],
      },
      more: {
        points: [
          "70 of 98 test cars correct",
          "USA 50 of 57, Europe 12 of 24, Japan 8 of 17",
          "One limit: we picked k using the same test cars, so the real score may be slightly lower",
          "As percentages: USA 88%, Europe 50%, Japan 47%",
          "The most common mistake was calling a European car American, which happened 8 times",
          "There are far more American cars in the data, so close calls lean towards USA",
        ],
      },
    },
  ],
  outcome: {
    title: "Conclusion",
    text: "Partly. Size and power give away the big American cars, but four numbers aren't enough to tell small cars apart.",
  },
};
