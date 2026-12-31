export const reservationTimes = [
  "07:30",
  "08:30",
  "09:30",
  "10:30",
  "12:00",
  "13:00",
  "14:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
] as const;

export const reservationOccasions = ["No occasion", "Birthday", "Anniversary", "Business meal", "Other"] as const;

export function isReservationTime(value: string) {
  return (reservationTimes as readonly string[]).includes(value);
}
