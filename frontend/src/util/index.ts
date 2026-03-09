export const shortenHash = (hash: string, start = 6, end = 4) => {
  return `${hash.slice(0, start)}...${hash.slice(-end)}`;
};

export const timestampToDateString = (timestamp: number) => {
  const dateObj = new Date(timestamp);
  const year = dateObj.getFullYear();
  const month = (dateObj.getMonth() + 1).toString().padStart(2, '0');
  const day = dateObj.getDate().toString().padStart(2, '0');
  const hours = dateObj.getHours().toString().padStart(2, '0');
  const minutes = dateObj.getMinutes().toString().padStart(2, '0');
  const seconds = dateObj.getSeconds().toString().padStart(2, '0');

  return `${hours}:${minutes}:${seconds} ${year}/${month}/${day}`;
};

export const kToT = (kistos: number) => {
  return kistos * __K_TO_T_RATIO__;
};

export const tToK = (terrys: number) => {
  return terrys / __K_TO_T_RATIO__;
};
