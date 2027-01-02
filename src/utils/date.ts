/** Today in the user's own time zone, as yyyy-MM-dd. */
export const getToday = () => {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${today.getFullYear()}-${month}-${day}`;
};

/** Turns yyyy-MM-dd into "January 1", adding the year when it isn't this year. */
export const formatDate = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: year === new Date().getFullYear() ? undefined : 'numeric',
  });
};
