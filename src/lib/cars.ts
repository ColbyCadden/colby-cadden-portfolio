import rows from "@/data/cars.json";

export interface Car {
  /** Miles per gallon, horsepower, pounds, seconds to 60 mph */
  measures: number[];
  origin: number;
  name: string;
  year: number;
}

export const ORIGINS = ["USA", "Japan", "Europe"];

/** The 392 cars of the UCI Auto MPG dataset the project was trained on */
export const cars: Car[] = (rows as (number | string)[][]).map((row) => ({
  measures: row.slice(0, 4) as number[],
  year: 1900 + (row[4] as number),
  origin: row[5] as number,
  name: row[6] as string,
}));

// Put all four measurements on the same scale, like StandardScaler does
const columns = [0, 1, 2, 3].map((k) => {
  const values = cars.map((car) => car.measures[k]);
  const mean = values.reduce((a, b) => a + b) / values.length;
  return { mean, spread: Math.sqrt(values.reduce((a, b) => a + (b - mean) ** 2, 0) / values.length) };
});
const scaled = cars.map((car) =>
  car.measures.map((value, k) => (value - columns[k].mean) / columns[k].spread),
);

const K = 4;

/** The four most similar other cars, closest first */
export function neighboursOf(index: number): number[] {
  const distance = (other: number) =>
    scaled[index].reduce((sum, value, k) => sum + (value - scaled[other][k]) ** 2, 0);
  return cars
    .map((_, other) => ({ other, away: other === index ? Infinity : distance(other) }))
    .sort((a, b) => a.away - b.away)
    .slice(0, K)
    .map(({ other }) => other);
}

/** Where the neighbours say a car is from, or null when the vote is tied */
export function vote(neighbours: number[]): { origin: number | null; votes: number } {
  const counts = ORIGINS.map((_, origin) => neighbours.filter((i) => cars[i].origin === origin).length);
  const votes = Math.max(...counts);
  const winners = counts.flatMap((count, origin) => (count === votes ? origin : []));
  return { origin: winners.length === 1 ? winners[0] : null, votes };
}
