export const getHour = () =>
  Number(
    new Date().toLocaleString("en-US", {
      timeZone: "Europe/Chisinau",
      hour: "numeric",
      hourCycle: "h23",
    }),
  );
