import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { VehicleCategory } from '@/types'

interface OtpState {
  sent: boolean
  verified: boolean
  sessionToken: string | null
  attempts: number
  lastSentAt: number | null
  cooldownActive: boolean
}

/** Choices made elsewhere on the site, carried into the request slip */
interface RequestPrefill {
  serviceType?: 'trip' | 'contract'
  vehicleType?: VehicleCategory
}

interface FormState {
  otp: OtpState
  prefill: RequestPrefill | null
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
  prefill: null,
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
    setRequestPrefill(state, action: PayloadAction<RequestPrefill>) {
      state.prefill = action.payload
    },
  },
})

export const {
  otpSent,
  otpVerified,
  otpAttemptFailed,
  resetOtp,
  setCooldown,
  setRequestPrefill,
} = formSlice.actions
export default formSlice.reducer
