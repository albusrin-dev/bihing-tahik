import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { config } from "@/config/resort";

interface BookingState {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomId: string | null;
}

interface BookingContextValue extends BookingState {
  isOpen: boolean;
  setField: <K extends keyof BookingState>(key: K, value: BookingState[K]) => void;
  open: (prefill?: Partial<BookingState>) => void;
  close: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

const today = new Date();
const fmt = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (d: Date, n: number) => {
  const c = new Date(d);
  c.setDate(c.getDate() + n);
  return c;
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookingState>({
    checkIn: fmt(addDays(today, 14)),
    checkOut: fmt(addDays(today, 17)),
    guests: 2,
    roomId: null,
  });
  const [isOpen, setIsOpen] = useState(false);

  const setField: BookingContextValue["setField"] = useCallback((key, value) => {
    setState((s) => ({ ...s, [key]: value }));
  }, []);

  const open = useCallback((prefill?: Partial<BookingState>) => {
    if (prefill) setState((s) => ({ ...s, ...prefill }));
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ ...state, isOpen, setField, open, close }),
    [state, isOpen, setField, open, close],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}

/** Pricing helpers — peak season is Dec–Apr. */
export function nightsBetween(checkIn: string, checkOut: string) {
  const a = new Date(checkIn).getTime();
  const b = new Date(checkOut).getTime();
  const diff = Math.round((b - a) / 86_400_000);
  return diff > 0 ? diff : 0;
}

export function isPeakSeason(checkIn: string) {
  const month = new Date(checkIn).getMonth(); // 0-indexed
  return month >= 11 || month <= 3;
}

export function priceBreakdown(roomNightly: number, checkIn: string, checkOut: string) {
  const nights = nightsBetween(checkIn, checkOut);
  const peak = isPeakSeason(checkIn);
  const nightly = peak
    ? Math.round(roomNightly * config.bookingSettings.seasonalMultiplier)
    : roomNightly;
  const subtotal = nightly * nights;
  const serviceFee = nights > 0 ? config.bookingSettings.serviceFee : 0;
  return { nights, peak, nightly, subtotal, serviceFee, total: subtotal + serviceFee };
}
