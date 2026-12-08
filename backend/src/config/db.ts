import mongoose from 'mongoose'
import { env } from './env.js'

export async function connectDatabase() {
  mongoose.set('strictQuery', true)
  await mongoose.connect(env.MONGODB_URI, {
    serverSelectionTimeoutMS: 3000,
  })
  console.log(`[db] connected → ${env.MONGODB_URI}`)
}

export async function disconnectDatabase() {
  await mongoose.disconnect()
}
