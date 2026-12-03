import { useMemo, useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { FaArrowLeft, FaClock, FaMapMarkerAlt, FaTicketAlt, FaDirections } from "react-icons/fa"
import PageBreadcrumbs from "../Components/PageBreadcrumbs"
import { EVENTS, EVENT_TYPES, WEEKDAY_NAMES, getEventTypeById, getMapsUrl, addDays } from "../Data/events"

const DATE_FILTERS = [
  { id: "today", label: "Today" },
  { id: "tomorrow", label: "Tomorrow" },
  { id: "weekend", label: "This Weekend" },
  { id: "all", label: "All Upcoming" },
]

// Weekly events repeat, so filters match on weekday.
// One-off events match on their calendar date.
// "This Weekend" counts Friday, Saturday and Sunday (Friday nights are part of the weekend in Goa).
const WEEKEND_DAYS = [5, 6, 0]

const sameDay = (a, b) => a.getTime() === b.getTime()

const matchesDateFilter = (event, filterId) => {
  if (filterId === "today") {
    return event.isOneOff
      ? sameDay(event.nextDate, addDays(0))
      : event.weekday === addDays(0).getDay()
  }
  if (filterId === "tomorrow") {
    return event.isOneOff
      ? sameDay(event.nextDate, addDays(1))
      : event.weekday === addDays(1).getDay()
  }
  if (filterId === "weekend") {
    if (event.isOneOff) {
      // Fri–Sun window for the current or next weekend (handles mid-weekend correctly).
      const day = addDays(0).getDay()
      const daysToFriday =
        day === 5 ? 0 : day === 6 ? -1 : day === 0 ? -2 : (5 - day + 7) % 7
      const weekendStart = addDays(daysToFriday)
      const weekendEnd = addDays(daysToFriday + 2)
      return (
        WEEKEND_DAYS.includes(event.weekday) &&
        event.nextDate.getTime() >= weekendStart.getTime() &&
        event.nextDate.getTime() <= weekendEnd.getTime()
      )
    }
    return WEEKEND_DAYS.includes(event.weekday)
  }
  return true
}

const formatDate = (date) =>
  date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })

const formatEventSchedule = (event) =>
  event.isOneOff
    ? formatDate(event.nextDate)
    : `Every ${WEEKDAY_NAMES[event.weekday]} · Next ${formatDate(event.nextDate)}`

const Events = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [dateFilter, setDateFilter] = useState("today")
  const [typeFilter, setTypeFilter] = useState("all")

  const visibleEvents = useMemo(
    () =>
      EVENTS.filter(
        (event) =>
          matchesDateFilter(event, dateFilter) &&
          (typeFilter === "all" || event.type === typeFilter)
      ),
    [dateFilter, typeFilter]
  )

  const chipBase =
    "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition whitespace-nowrap"
  const chipOn = "border-stone-900 bg-stone-900 text-white"
  const chipOff = "border-stone-200 bg-white text-stone-600 hover:border-stone-400"

  return (
    <div className="relative min-h-screen overflow-hidden bg-stone-50">
      <style>{`
        @keyframes eventsFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .events-fade-up { opacity: 0; animation: eventsFadeUp .5s ease-out forwards; }
        .events-scroll::-webkit-scrollbar { display: none; }
        .events-scroll { scrollbar-width: none; }
      `}</style>

      <div className="absolute inset-0 bg-linear-to-br from-yellow-200 via-yellow-100 to-amber-200" />
      <div className="pointer-events-none absolute -left-16 top-20 h-56 w-56 rounded-full bg-yellow-300/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-12 top-80 h-64 w-64 rounded-full bg-amber-300/40 blur-3xl" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="px-5 pt-5 pb-2">
          <button
            type="button"
            onClick={() => navigate("/")}
            aria-label="Go back"
            className="mb-8 grid h-10 w-10 place-items-center rounded-full border border-stone-200/80 bg-white/80 shadow-sm backdrop-blur"
          >
            <FaArrowLeft className="text-sm text-stone-700" />
          </button>

          <div className="events-fade-up" style={{ animationDelay: "40ms" }}>
            <PageBreadcrumbs pathname={pathname} />
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-rose-700/80">
              V Exclusive Events
            </p>
            <h1 className="mt-2 text-[2rem] font-bold leading-tight tracking-tight text-stone-900">
              Events in Goa
            </h1>
            <p className="mt-2 max-w-80 text-sm leading-relaxed text-stone-500">
              What's happening across Goa — music, parties, food, markets and heritage walks.
            </p>
          </div>
        </header>

        {/* Date filters */}
        <div
          className="events-fade-up events-scroll mt-4 flex gap-2 overflow-x-auto px-5 pb-1"
          style={{ animationDelay: "120ms" }}
          role="group"
          aria-label="Filter by date"
        >
          {DATE_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setDateFilter(filter.id)}
              aria-pressed={dateFilter === filter.id}
              className={`${chipBase} ${dateFilter === filter.id ? chipOn : chipOff}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Type filters */}
        <div
          className="events-fade-up events-scroll mt-2 flex gap-2 overflow-x-auto px-5 pb-2"
          style={{ animationDelay: "160ms" }}
          role="group"
          aria-label="Filter by type"
        >
          <button
            type="button"
            onClick={() => setTypeFilter("all")}
            aria-pressed={typeFilter === "all"}
            className={`${chipBase} ${typeFilter === "all" ? chipOn : chipOff}`}
          >
            All types
          </button>
          {EVENT_TYPES.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => setTypeFilter(type.id)}
              aria-pressed={typeFilter === type.id}
              className={`${chipBase} ${typeFilter === type.id ? chipOn : chipOff}`}
            >
              <span aria-hidden="true" className="mr-1">{type.emoji}</span>
              {type.label}
            </button>
          ))}
        </div>

        {/* Event list */}
        <main className="flex flex-1 flex-col gap-4 px-5 pb-12 pt-4">
          {visibleEvents.length === 0 && (
            <div className="events-fade-up rounded-3xl border border-dashed border-stone-300 bg-white/70 p-8 text-center">
              <p className="text-lg font-bold text-stone-800">No events match this filter</p>
              <p className="mt-1 text-sm text-stone-500">Try another day or type.</p>
            </div>
          )}

          {visibleEvents.map((event, index) => {
            const type = getEventTypeById(event.type)
            return (
              <article
                key={event.id}
                className="events-fade-up overflow-hidden rounded-3xl border border-white/80 bg-white shadow-[0_14px_40px_-26px_rgba(28,25,23,0.5)]"
                style={{ animationDelay: `${200 + index * 80}ms` }}
              >
                <div className="relative h-40 w-full overflow-hidden">
                  {event.image ? (
                    <img
                      src={event.image}
                      alt={event.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className="grid h-full w-full place-items-center bg-linear-to-br from-amber-400 via-orange-400 to-rose-400 text-6xl"
                      aria-hidden="true"
                    >
                      {type ? type.emoji : "🎪"}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-black/0" aria-hidden="true" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-stone-800 shadow">
                    {type ? `${type.emoji} ${type.label}` : "Event"}
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-stone-900/80 px-3 py-1 text-xs font-semibold text-white">
                    {formatEventSchedule(event)}
                  </span>
                </div>

                <div className="p-5">
                  <h2 className="text-xl font-bold leading-tight tracking-tight text-stone-900">
                    {event.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone-500">{event.description}</p>

                  <dl className="mt-4 grid gap-2.5 text-sm text-stone-700">
                    <div className="flex items-center gap-2.5">
                      <FaClock className="shrink-0 text-rose-600" aria-hidden="true" />
                      <dt className="sr-only">Time</dt>
                      <dd>{event.time}</dd>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <FaMapMarkerAlt className="shrink-0 text-rose-600" aria-hidden="true" />
                      <dt className="sr-only">Location</dt>
                      <dd>{event.venue}, {event.area}</dd>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <FaTicketAlt className="shrink-0 text-rose-600" aria-hidden="true" />
                      <dt className="sr-only">Price</dt>
                      <dd>
                        {event.price}
                        {event.booking ? ` · ${event.booking}` : ""}
                      </dd>
                    </div>
                  </dl>

                  <a
                    href={getMapsUrl(event)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-stone-700"
                  >
                    <FaDirections aria-hidden="true" />
                    Get directions
                  </a>
                </div>
              </article>
            )
          })}
        </main>
      </div>
    </div>
  )
}

export default Events
