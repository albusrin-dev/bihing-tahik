import { useState } from "react";
import { config, formatPrice } from "@/config/resort";
import {
  useBooking,
  priceBreakdown,
  nightsBetween,
} from "@/context/booking";

const steps = ["Dates & Guests", "Choose Room", "Checkout"] as const;

export function BookingModal() {
  const booking = useBooking();
  const [step, setStep] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  if (!booking.isOpen) return null;

  const selectedRoom = config.rooms.find((r) => r.id === booking.roomId) ?? null;
  const nights = nightsBetween(booking.checkIn, booking.checkOut);
  const breakdown = selectedRoom
    ? priceBreakdown(selectedRoom.pricePerNight, booking.checkIn, booking.checkOut)
    : null;

  const close = () => {
    booking.close();
    setTimeout(() => {
      setStep(0);
      setConfirmed(false);
    }, 250);
  };

  const canContinue =
    step === 0 ? nights > 0 : step === 1 ? !!selectedRoom : true;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center">
      <button
        aria-label="Close booking"
        onClick={close}
        className="absolute inset-0 bg-ocean/60 backdrop-blur-sm animate-in fade-in"
      />
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-card shadow-lift animate-in slide-in-from-bottom-6 sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div>
            <p className="eyebrow text-wood">Reserve</p>
            <h3 className="font-serif text-2xl text-foreground">{config.hotelName}</h3>
          </div>
          <button
            onClick={close}
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {!confirmed && (
          <div className="flex gap-2 px-6 pt-5">
            {steps.map((label, i) => (
              <div key={label} className="flex-1">
                <div
                  className={`h-0.5 w-full rounded-full transition-colors duration-500 ${
                    i <= step ? "bg-wood" : "bg-border"
                  }`}
                />
                <p
                  className={`mt-2 text-[0.65rem] uppercase tracking-[0.16em] ${
                    i <= step ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmed ? (
            <div className="py-8 text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-wood/10 text-2xl text-wood">
                ✓
              </div>
              <h4 className="font-serif text-3xl text-foreground">Request received</h4>
              <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
                Thank you. Our reservations team will confirm your stay at {config.hotelName} within
                24 hours via email.
              </p>
              <button
                onClick={close}
                className="mt-8 rounded-full bg-ocean px-8 py-3 text-sm uppercase tracking-[0.2em] text-ocean-foreground transition-opacity hover:opacity-90"
              >
                Done
              </button>
            </div>
          ) : step === 0 ? (
            <div className="space-y-5">
              <Field label="Check in">
                <input
                  type="date"
                  value={booking.checkIn}
                  onChange={(e) => booking.setField("checkIn", e.target.value)}
                  className="booking-input"
                />
              </Field>
              <Field label="Check out">
                <input
                  type="date"
                  value={booking.checkOut}
                  min={booking.checkIn}
                  onChange={(e) => booking.setField("checkOut", e.target.value)}
                  className="booking-input"
                />
              </Field>
              <Field label="Guests">
                <select
                  value={booking.guests}
                  onChange={(e) => booking.setField("guests", Number(e.target.value))}
                  className="booking-input"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </Field>
              {nights > 0 && (
                <p className="text-sm text-muted-foreground">
                  {nights} {nights === 1 ? "night" : "nights"} selected.
                </p>
              )}
            </div>
          ) : step === 1 ? (
            <div className="space-y-3">
              {config.rooms.map((room) => {
                const active = booking.roomId === room.id;
                return (
                  <button
                    key={room.id}
                    onClick={() => booking.setField("roomId", room.id)}
                    className={`flex w-full items-center gap-4 rounded-xl border p-3 text-left transition-all ${
                      active
                        ? "border-wood bg-wood/5 shadow-soft"
                        : "border-border hover:border-wood/50"
                    }`}
                  >
                    <img
                      src={room.image}
                      alt={room.name}
                      loading="lazy"
                      className="h-20 w-24 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-lg leading-tight text-foreground">
                        {room.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Sleeps {room.capacity} · {formatPrice(room.pricePerNight)}/night
                      </p>
                    </div>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[0.6rem] ${
                        active ? "border-wood bg-wood text-wood-foreground" : "border-border"
                      }`}
                    >
                      {active ? "✓" : ""}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-5">
              {selectedRoom && breakdown && (
                <>
                  <div className="flex items-center gap-4">
                    <img
                      src={selectedRoom.image}
                      alt={selectedRoom.name}
                      loading="lazy"
                      className="h-16 w-20 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-serif text-xl text-foreground">{selectedRoom.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {booking.checkIn} → {booking.checkOut} · {booking.guests} guests
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-border pt-4 text-sm">
                    {breakdown.peak && (
                      <p className="text-xs uppercase tracking-[0.16em] text-wood">
                        Peak season rate applied
                      </p>
                    )}
                    <Row
                      label={`${formatPrice(breakdown.nightly)} × ${breakdown.nights} nights`}
                      value={formatPrice(breakdown.subtotal)}
                    />
                    <Row label="Service fee" value={formatPrice(breakdown.serviceFee)} />
                    <div className="flex items-center justify-between border-t border-border pt-3 text-base">
                      <span className="font-serif text-lg text-foreground">Total</span>
                      <span className="font-serif text-xl text-foreground">
                        {formatPrice(breakdown.total)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg bg-sand/50 px-4 py-3 text-xs text-sand-foreground">
                    <span className="text-wood">●</span> Best price guaranteed — book direct and save.
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {!confirmed && (
          <div className="flex items-center justify-between gap-3 border-t border-border px-6 py-4">
            {step > 0 ? (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="text-sm uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                Back
              </button>
            ) : (
              <span />
            )}
            <button
              disabled={!canContinue}
              onClick={() => (step === 2 ? setConfirmed(true) : setStep((s) => s + 1))}
              className="rounded-full bg-ocean px-8 py-3 text-sm uppercase tracking-[0.2em] text-ocean-foreground transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {step === 2 ? "Confirm Request" : "Continue"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-muted-foreground">
      <span>{label}</span>
      <span className="text-foreground">{value}</span>
    </div>
  );
}
