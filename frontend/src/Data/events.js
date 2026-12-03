import hilltopMarketImage from "../assets/Hiltopmarket.jpg"
import aerreoImage from "../assets/Aerreo.webp"
import henriBergmanImage from "../assets/Henri_bergman.webp"
import cryDaddyImage from "../assets/cry_daddy_by_anirban.webp"
import illaiyarajaImage from "../assets/Illaiyaraja.webp"
import underConstructionImage from "../assets/Under_construction.webp"
import bunXapaImage from "../assets/Bun_xapa.webp"
import madmenImage from "../assets/Madmen.webp"

/*
 * Weekly recurring events use `weekday` (Date.getDay(): 0 = Sunday ... 6 = Saturday).
 * One-off events use `date` as YYYY-MM-DD. Past one-offs are dropped from Upcoming.
 * Entries without an image show a placeholder panel instead.
 * Do not invent booking URLs — booking is display-only when a platform name is known.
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
  {
    id: "dj-aerreo-unvrs",
    title: "DJ Aerreo",
    type: "party",
    date: "2026-12-03",
    time: "Time TBA",
    venue: "UNVRS Club",
    area: "Vagator",
    price: "₹2,500 onwards",
    booking: "BookMyShow",
    description:
      "Get ready for an electrifying night. Experience high energy beats, immersive experience and premium night life.",
    image: aerreoImage,
  },
  {
    id: "henri-bergmann-salud",
    title: "Henri Bergmann at Salud | Goa",
    type: "music",
    date: "2026-12-04",
    time: "Time TBA",
    venue: "Salud",
    area: "Vagator",
    price: "₹599 onwards",
    booking: "District by Zomato",
    description:
      "A standout name in the global melodic house and techno scene, Henri Bergmann arrives at Salud, Goa.",
    image: henriBergmanImage,
  },
  {
    id: "dj-skuro-masaya",
    title: "Masaya Goa Presents DJ SKURO Live",
    type: "music",
    date: "2026-12-04",
    time: "Time TBA",
    venue: "Masaya",
    area: "Vagator",
    price: "₹1,499 onwards",
    booking: "District by Zomato",
    description:
      "Get ready to lose yourself in the rhythm as SKURO takes over Masaya Goa for an unforgettable night of underground techno.",
    image: null,
  },
  {
    id: "cry-daddy-anirban-dasgupta",
    title: "Cry Daddy by Anirban Dasgupta",
    type: "culture",
    date: "2026-12-05",
    time: "Time TBA",
    venue: "Z Square Banquets",
    area: "Goa",
    price: "₹2,000 onwards",
    booking: "BookMyShow",
    description:
      "Anirban Dasgupta's Cry Daddy is an immersive comedy show exploring 2 childhood with a twist.",
    image: cryDaddyImage,
  },
  {
    id: "ilaiyaraaja-live-goa",
    title: "Ilaiyaraaja Live in Goa",
    type: "music",
    date: "2026-12-05",
    time: "Time TBA",
    venue: "Bambolim Athletic Stadium",
    area: "Kujira Velem Bhat",
    price: "₹999 onwards",
    booking: "BookMyShow",
    description:
      "An unforgettable evening of timeless music, powerful orchestration, and shared memories.",
    image: illaiyarajaImage,
  },
  {
    id: "under-construction-dynamo",
    title: "Under Construction – Dynamo Goa",
    type: "party",
    date: "2026-12-05",
    time: "Time TBA",
    venue: "Dynamo",
    area: "Goa",
    price: "₹999 onwards",
    booking: "Sort My Scene",
    description:
      "Under Construction concept is all about creating site inside club bringing that raw and unfinished look with some extra metallic elements.",
    image: underConstructionImage,
  },
  {
    id: "bun-xapa-artistry",
    title: "Bun Xapa at Artistry, Goa",
    type: "music",
    date: "2026-12-05",
    time: "Time TBA",
    venue: "Artistry Goa",
    area: "Goa",
    price: "₹712 onwards",
    booking: "Sort My Scene",
    description:
      "South Africa's Afro House powerhouse brings tribal drums, deep grooves and anthems like 'Yeke Yeke' & 'Hate It'.",
    image: bunXapaImage,
  },
  {
    id: "madmen-d-drop-hammerzz",
    title: "Madmen Live at D-Dropp Hammerzz",
    type: "music",
    date: "2026-12-06",
    time: "Time TBA",
    venue: "D-Drop Hammerzz",
    area: "Vagator",
    price: "₹2,000 onwards",
    booking: "District by Zomato",
    description:
      "Gather your crew, hit the dance floor, and get ready for a night where the music never stops and the vibes are always on point!",
    image: madmenImage,
  },
]

export const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

export const addDays = (days) => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() + days)
  return date
}

// Parse YYYY-MM-DD as a local calendar date (avoids UTC timezone shift).
export const parseEventDate = (dateStr) => {
  const [year, month, day] = dateStr.split("-").map(Number)
  const date = new Date(year, month - 1, day)
  date.setHours(0, 0, 0, 0)
  return date
}

// The next calendar date (today included) that falls on the given weekday.
export const nextOccurrence = (weekday) => {
  const today = addDays(0)
  const diff = (weekday - today.getDay() + 7) % 7
  return addDays(diff)
}

const enrichEvent = (event) => {
  if (event.date) {
    const nextDate = parseEventDate(event.date)
    return {
      ...event,
      weekday: nextDate.getDay(),
      nextDate,
      isOneOff: true,
    }
  }

  return {
    ...event,
    nextDate: nextOccurrence(event.weekday),
    isOneOff: false,
  }
}

const isUpcoming = (event) => {
  if (!event.isOneOff) return true
  return event.nextDate.getTime() >= addDays(0).getTime()
}

export const EVENTS = RAW_EVENTS.map(enrichEvent)
  .filter(isUpcoming)
  .sort((a, b) => a.nextDate - b.nextDate || a.title.localeCompare(b.title))

export const getEventTypeById = (typeId) =>
  EVENT_TYPES.find((type) => type.id === typeId) || null

export const getMapsUrl = (event) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venue}, ${event.area}, Goa`)}`
