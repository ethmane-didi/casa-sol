import type { GuestDetails, StayInput } from "@/lib/booking";
import type { ISODate } from "@/lib/dates";
import type { SuiteSlug } from "@/lib/suites";

export type Step = "stay" | "suite" | "details" | "review" | "confirmed";

export const STEPS: { id: Exclude<Step, "confirmed">; label: string }[] = [
  { id: "stay", label: "Dates & guests" },
  { id: "suite", label: "Suite" },
  { id: "details", label: "Your details" },
  { id: "review", label: "Review" },
];

export type BookingState = StayInput & {
  step: Step;
  guest: GuestDetails;
  reference?: string;
};

export const emptyGuest: GuestDetails = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  arrival: "16:00 – 18:00",
  requests: "",
  acknowledge: false,
};

export const initialBooking: BookingState = {
  step: "stay",
  adults: 2,
  children: 0,
  guest: emptyGuest,
};

export type BookingAction =
  | { type: "prefill"; suite?: SuiteSlug }
  | { type: "dates"; checkIn?: ISODate; checkOut?: ISODate }
  | { type: "guests"; adults?: number; children?: number }
  | { type: "suite"; suite?: SuiteSlug }
  | { type: "guest"; patch: Partial<GuestDetails> }
  | { type: "step"; step: Step }
  | { type: "confirm"; reference: string }
  | { type: "reset" };

export function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case "prefill": {
      // A finished reservation starts fresh; otherwise keep progress.
      const base = state.step === "confirmed" ? initialBooking : state;
      return { ...base, suite: action.suite ?? base.suite };
    }
    case "dates":
      return { ...state, checkIn: action.checkIn, checkOut: action.checkOut };
    case "guests":
      return {
        ...state,
        adults: action.adults ?? state.adults,
        children: action.children ?? state.children,
      };
    case "suite":
      return { ...state, suite: action.suite };
    case "guest":
      return { ...state, guest: { ...state.guest, ...action.patch } };
    case "step":
      return { ...state, step: action.step };
    case "confirm":
      return { ...state, step: "confirmed", reference: action.reference };
    case "reset":
      return initialBooking;
  }
}
