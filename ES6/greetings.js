export function sayHello(name, time) {
  const text =
    time < 12
      ? `Good morning, ${name}`
      : time < 18
      ? `Good afternoon, ${name}`
      : `Good evening, ${name}`;

  return text;
}