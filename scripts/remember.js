#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Get message from command line argument
const message = process.argv[2];

if (!message) {
  console.error('Usage: remember.js "message to remember"');
  process.exit(1);
}

// Get current date
const now = new Date();
const dateStr = now.toISOString().split('T')[0]; // YYYY-MM-DD
const timeStr = now.toTimeString().split(' ')[0]; // HH:MM:SS

// Define data directory and file path
const dataDir = path.join(__dirname, '..', 'data');
const filePath = path.join(dataDir, `${dateStr}.txt`);

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Create log entry
const logEntry = `[${timeStr}] ${message}\n`;

// Append to file
fs.appendFileSync(filePath, logEntry, 'utf8');

console.log(`✓ Logged to ${dateStr}.txt: ${logEntry.trim()}`);
