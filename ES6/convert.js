export const convert = (celsius) => {
  const fahrenheit = (celsius * 9) / 5 + 32;

  let status =
    celsius > 30 ? "Hot" :
    celsius >= 15 ? "Warm" :
    "Cold";

  return `${celsius}°C = ${fahrenheit}°F (${status})`;
};
