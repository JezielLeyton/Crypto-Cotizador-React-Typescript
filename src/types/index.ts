import { z } from 'zod'
import { CurrencySchema, CryptoCurrencyResponseSchema, PairShema, CryptoPriceSchema} from '../schema/crypto-schema'

export type Currency = z.infer<typeof CurrencySchema>
export type CryptoCurrency = z.infer<typeof CryptoCurrencyResponseSchema>
export type Pair = z.infer<typeof PairShema>
export type CryptoPrice = z.infer<typeof CryptoPriceSchema>