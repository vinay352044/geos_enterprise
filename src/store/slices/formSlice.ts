import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface OtpState {
  sent: boolean
  verified: boolean
  sessionToken: string | null
  attempts: number
  lastSentAt: number | null
  cooldownActive: boolean
}

/** First booking details picked up in the hero, carried into the full form */
interface TripDraft {
  pickupLocation: string
  dropLocation: string
  tripStartDate: string
}

interface FormState {
  otp: OtpState
  tripDraft: TripDraft | null
  prefilledVehicleType: string | null
}

const initialState: FormState = {
  otp: {
    sent: false,
    verified: false,
    sessionToken: null,
    attempts: 0,
    lastSentAt: null,
    cooldownActive: false,
  },
  tripDraft: null,
  prefilledVehicleType: null,
}

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    otpSent(state, action: PayloadAction<number>) {
      state.otp.sent = true
      state.otp.lastSentAt = action.payload
      state.otp.cooldownActive = true
    },
    otpVerified(state, action: PayloadAction<string>) {
      state.otp.verified = true
      state.otp.sessionToken = action.payload
    },
    otpAttemptFailed(state) {
      state.otp.attempts += 1
    },
    resetOtp(state) {
      state.otp = initialState.otp
    },
    setCooldown(state, action: PayloadAction<boolean>) {
      state.otp.cooldownActive = action.payload
    },
    setTripDraft(state, action: PayloadAction<TripDraft | null>) {
      state.tripDraft = action.payload
    },
    setPrefilledVehicleType(state, action: PayloadAction<string | null>) {
      state.prefilledVehicleType = action.payload
    },
  },
})

export const {
  otpSent,
  otpVerified,
  otpAttemptFailed,
  resetOtp,
  setCooldown,
  setTripDraft,
  setPrefilledVehicleType,
} = formSlice.actions
export default formSlice.reducer
