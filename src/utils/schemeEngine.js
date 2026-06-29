import { schemes } from "../data/schemes.js";

export const checkEligibility = (user) => {
  const { age, state, income } = user;

  const eligible = [];

  for (const scheme of schemes) {
    const ageMatch =
      age >= scheme.minAge && age <= scheme.maxAge;

    const stateMatch =
      scheme.states.includes("All") ||
      scheme.states.includes(state);

    const incomeMatch = income <= scheme.maxIncome;

    if (ageMatch && stateMatch && incomeMatch) {
      eligible.push(scheme);
    }
  }

  return eligible;
};