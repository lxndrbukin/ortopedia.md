export const getHour = () =>
  Number(
    new Date().toLocaleString("en-US", {
      timeZone: "Europe/Chisinau",
      hour: "numeric",
      hourCycle: "h23",
    }),
  );

export const range = (start: number, end: number, step = 1) => {
  return Array.from(
    { length: Math.ceil((end - start) / step) + 1 },
    (_, i) => start + i * step,
  );
};
