import hilltopMarketImage from "../assets/Hiltopmarket.jpg"

/*
 * Weekly recurring events supplied by the client.
 * weekday uses JavaScript's Date.getDay(): 0 = Sunday ... 6 = Saturday.
 * Anything marked "to be confirmed" was not provided by the client — fill it in before launch.
 * Entries without an image show a placeholder panel instead.
 */

export const EVENT_TYPES = [
  { id: "music", label: "Music", emoji: "🎶" },
  { id: "party", label: "Party", emoji: "🎉" },
  { id: "food", label: "Food", emoji: "🍽" },
  { id: "market", label: "Market", emoji: "🛍" },
  { id: "culture", label: "Culture", emoji: "🏛" },
]

const RAW_EVENTS = [
  {
    id: "hilltop-friday-night-market",
    title: "Friday Night Market at Hilltop",
    type: "market",
    weekday: 5,
    time: "3:00 PM – 1:00 AM",
    venue: "Hilltop Market",
    area: "Vagator",
    price: "₹200 entry",
    description:
      "Night market with stalls, music and lights in the trees. The full party vibe kicks in as the night rolls on.",
    image: hilltopMarketImage,
  },
  {
    id: "mapusa-friday-market",
    title: "Friday Market at Mapusa",
    type: "market",
    weekday: 5,
    time: "9:00 AM – 7:00 PM",
    venue: "Mapusa Friday Market",
    area: "Mapusa",
    price: "Free entry",
    description: "Weekly Friday market in Mapusa.",
    image: null,
  },
  {
    id: "anjuna-wednesday-flea-market",
    title: "Wednesday Flea Market at Anjuna",
    type: "market",
    weekday: 3,
    time: "9:00 AM – 9:00 PM",
    venue: "Anjuna Flea Market",
    area: "Anjuna",
    price: "Free entry",
    description: "Weekly Wednesday flea market in Anjuna.",
    image: null,
  },
]

export const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

export const addDays = (days) => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() + days)
  return date
}

// The next calendar date (today included) that falls on the given weekday.
export const nextOccurrence = (weekday) => {
  const today = addDays(0)
  const diff = (weekday - today.getDay() + 7) % 7
  return addDays(diff)
}

export const EVENTS = RAW_EVENTS.map((event) => ({
  ...event,
  nextDate: nextOccurrence(event.weekday),
}))

export const getEventTypeById = (typeId) =>
  EVENT_TYPES.find((type) => type.id === typeId) || null

export const getMapsUrl = (event) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venue}, ${event.area}, Goa`)}`
