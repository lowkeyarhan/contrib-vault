export const DAY = 86400000;

export const day = (t) => new Date(t).toISOString().slice(0, 10);
export const local = (t) =>
  new Date(t).toLocaleDateString("en-CA", {
    timeZone: process.env.TIMEZONE || "UTC",
  });
