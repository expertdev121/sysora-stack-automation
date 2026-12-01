import Script from "next/script";

import { booking } from "@/content/landing/booking";

/**
 * The live GoHighLevel booking calendar, moved out of the page so the
 * December redesign could change everything around it without touching
 * the one part that must not change.
 *
 * It is not a form of ours: the calendar, the free/busy and the
 * confirmation mail all live in GHL, so anything rebuilt here would be a
 * second source of truth for the same appointment.
 *
 * The widget is an iframe whose height changes as the visitor moves from
 * picking a day to picking a time. form_embed.js is GHL's resizer and
 * finds the frame by the id below, so the id and the script have to stay
 * together.
 */
export function BookingEmbed() {
  return (
    <>
      {/* form_embed.js parks the frame at opacity:0, left:-9999px and
          only reveals it once the widget posts back that it is ready.
          That message never arrives for this calendar, so the booking
          UI loads and stays invisible. These rules win over the
          script's inline styles; it still sets height, so the frame
          keeps resizing between the month and time steps. */}
      <style>{`
        .ghl-booking iframe {
          position: static !important;
          left: auto !important;
          opacity: 1 !important;
          visibility: visible !important;
          pointer-events: auto !important;
        }
      `}</style>

      <div className="ghl-booking">
        <iframe
          src={booking.calendar.src}
          id={booking.calendar.embedId}
          title={booking.calendar.title}
          scrolling="no"
          className="block w-full min-h-[720px] border-0"
        />
      </div>

      {/* GoHighLevel's resizer. afterInteractive, not beforeInteractive:
          it looks for the iframe by id, so it has to run after paint. */}
      <Script src={booking.calendar.script} strategy="afterInteractive" />
    </>
  );
}
