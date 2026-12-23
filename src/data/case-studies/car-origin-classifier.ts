import type { CaseStudyContent } from "@/types/case-study";

const base = "/images/projects/car-origin-classifier";

export const carOriginClassifierCaseStudy: CaseStudyContent = {
  meta: {
    slug: "car-origin-classifier",
    title: "Machine Learning kNN Classifier",
    subtitle:
      "ENDG 319 team research project asking whether a car's specifications reveal where it comes from. We trained a k-nearest neighbours (kNN) model on 392 cars from 1970 to 1982 to predict USA, Europe, or Japan from four measurements. It classified 71.4% of unseen cars correctly.",
    subtitleBullets: ["Team project with Feras, Saad, and Yohan."],
    status: "Completed",
    statusTone: "success",
    toolsSummary:
      "We worked in Python and Jupyter, using pandas to clean the data, Matplotlib and seaborn to plot it, and scikit-learn to scale the data, train the model, and evaluate it.",
    projectType: "ENDG 319 · CURE team project",
    heroImage: `${base}/weight-vs-mpg.png`,
    heroAlt:
      "Scatter plot of weight against fuel efficiency for 392 cars, coloured by origin",
    hideHeroImage: true,
  },

  spec: [],

  sections: [],

  analysisSections: [
    {
      id: "pairplot",
      label: "Pairplot",
      figure: {
        src: `${base}/pairplot.png`,
        alt: "Pairplot of fuel efficiency, horsepower, weight, and acceleration time. American cars extend into the heavy, high-horsepower range while European and Japanese cars overlap in the light, efficient range.",
        caption:
          "Every pair of inputs, coloured by origin. The diagonal shows how each input is distributed.",
        width: 1600,
        height: 1375,
      },
    },
    {
      id: "tuning",
      label: "Choosing the Model",
      bullets: [
        "kNN classifies a car by a vote among the k most similar cars in the training set",
        "Inputs were scaled first. Otherwise weight, in the thousands, would drown out acceleration, in the tens",
        "We tested k from 1 to 30 with two scaling methods, 60 models in total",
        "k = 1 scored 100% on training data because it memorizes every car, so we ruled it out as overfitting",
        "Of the rest, k = 4 with StandardScaler had the highest test accuracy",
      ],
      figure: {
        src: `${base}/k-sweep.png`,
        alt: "Training and test accuracy for k from 1 to 30 with MinMaxScaler and StandardScaler. The chosen model, k = 4 with StandardScaler, reaches 71.4 percent test accuracy.",
        caption:
          "Accuracy for each k. The gap between the lines at low k is the model memorizing its training data.",
        width: 1600,
        height: 737,
      },
    },
    {
      id: "results",
      label: "Results",
      bullets: [
        "American cars were identified correctly 88% of the time (50 of 57)",
        "European cars were correct 50% of the time (12 of 24) and Japanese cars 47% (8 of 17)",
        "The most common mistake was labelling a European car as American (8 cars)",
        "This matched what the plots suggested: size and power give away the big American cars, while small cars from all three regions look alike on these four inputs",
      ],
      figure: {
        src: `${base}/confusion-matrix.png`,
        alt: "Confusion matrix. Actual USA: 50 predicted USA, 6 Europe, 1 Japan. Actual Europe: 8 USA, 12 Europe, 4 Japan. Actual Japan: 4 USA, 5 Europe, 8 Japan.",
        caption:
          "Predictions for the 98 test cars. Each row is a car's actual origin, and the diagonal is correct.",
        width: 1325,
        height: 993,
        narrow: true,
      },
    },
    {
      id: "summary",
      label: "Summary",
      bullets: [
        "Question: can fuel efficiency, horsepower, weight, and acceleration tell us where a car comes from?",
        "Data: 392 cars from the UCI Auto MPG dataset (245 USA, 79 Japan, 68 Europe), with 294 for training and 98 held out for testing",
        "Result: kNN with k = 4 and StandardScaler reached 71.4% test accuracy (70 of 98), against 58.2% for always guessing USA",
        "Why: nearly every heavy car was American, while small European and Japanese cars overlapped",
        "Limitations: k was chosen on the same test cars, so the score may be slightly high, and the American majority pulls uncertain predictions toward USA",
      ],
    },
  ],

  versions: [],

  v3Direction: { label: "", focus: [] },

  visuals: [],
};
