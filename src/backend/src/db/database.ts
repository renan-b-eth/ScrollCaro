import Database from 'better-sqlite3'
import path from 'path'
import { User, UserState } from '../types'

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '../../../../data/scrollcaro.db')

let db: Database.Database | null = null

export function getDatabase(): Database.Database {
  if (!db) {
    // Ensure the data directory exists
    const fs = require('fs')
    const dataDir = path.dirname(DB_PATH)
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }
    
    db = new Database(DB_PATH)
    db.pragma('journal_mode = WAL')
    initializeDatabase(db)
  }
  return db
}

function initializeDatabase(database: Database.Database): void {
  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      phone TEXT UNIQUE NOT NULL,
      state TEXT NOT NULL DEFAULT 'nova_conversa',
      salary_goal REAL,
      screen_time_image TEXT,
      stripe_session_id TEXT,
      stripe_payment_status TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `)

  database.exec(`
    CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone)
  `)

  database.exec(`
    CREATE INDEX IF NOT EXISTS idx_users_state ON users(state)
  `)

  database.exec(`
    CREATE INDEX IF NOT EXISTS idx_users_stripe_session ON users(stripe_session_id)
  `)
}

export function createUser(phone: string, id: string): User {
  const database = getDatabase()
  
  const stmt = database.prepare(`
    INSERT INTO users (id, phone, state, created_at, updated_at)
    VALUES (?, ?, 'nova_conversa', datetime('now'), datetime('now'))
  `)
  
  stmt.run(id, phone)
  
  return getUserByPhone(phone)!
}

export function getUserByPhone(phone: string): User | undefined {
  const database = getDatabase()
  
  const stmt = database.prepare(`
    SELECT * FROM users WHERE phone = ?
  `)
  
  return stmt.get(phone) as User | undefined
}

export function getUserById(id: string): User | undefined {
  const database = getDatabase()
  
  const stmt = database.prepare(`
    SELECT * FROM users WHERE id = ?
  `)
  
  return stmt.get(id) as User | undefined
}

export function getUserByStripeSession(sessionId: string): User | undefined {
  const database = getDatabase()
  
  const stmt = database.prepare(`
    SELECT * FROM users WHERE stripe_session_id = ?
  `)
  
  return stmt.get(sessionId) as User | undefined
}

export function updateUserState(phone: string, state: UserState): void {
  const database = getDatabase()
  
  const stmt = database.prepare(`
    UPDATE users 
    SET state = ?, updated_at = datetime('now')
    WHERE phone = ?
  `)
  
  stmt.run(state, phone)
}

export function updateUserSalary(phone: string, salaryGoal: number): void {
  const database = getDatabase()
  
  const stmt = database.prepare(`
    UPDATE users 
    SET salary_goal = ?, state = 'esperando_foto', updated_at = datetime('now')
    WHERE phone = ?
  `)
  
  stmt.run(salaryGoal, phone)
}

export function updateUserScreenTime(phone: string, imageBase64: string): void {
  const database = getDatabase()
  
  const stmt = database.prepare(`
    UPDATE users 
    SET screen_time_image = ?, state = 'aguardando_pagamento', updated_at = datetime('now')
    WHERE phone = ?
  `)
  
  stmt.run(imageBase64, phone)
}

export function updateUserStripeSession(phone: string, sessionId: string): void {
  const database = getDatabase()
  
  const stmt = database.prepare(`
    UPDATE users 
    SET stripe_session_id = ?, updated_at = datetime('now')
    WHERE phone = ?
  `)
  
  stmt.run(sessionId, phone)
}

export function updateUserPaymentStatus(phone: string, status: string): void {
  const database = getDatabase()
  
  const stmt = database.prepare(`
    UPDATE users 
    SET stripe_payment_status = ?, state = 'concluido', updated_at = datetime('now')
    WHERE phone = ?
  `)
  
  stmt.run(status, phone)
}

export function resetUser(phone: string): void {
  const database = getDatabase()
  
  const stmt = database.prepare(`
    UPDATE users 
    SET state = 'nova_conversa', salary_goal = NULL, screen_time_image = NULL, 
        stripe_session_id = NULL, stripe_payment_status = NULL, updated_at = datetime('now')
    WHERE phone = ?
  `)
  
  stmt.run(phone)
}