import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { db } from "../server/db";
import { users } from "../shared/schema";
import { eq } from "drizzle-orm";

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function createDemoPasswords() {
  console.log("Creating demo passwords...");
  
  const demoUsers = [
    { username: 'collector_john', password: 'demo123' },
    { username: 'antique_sarah', password: 'demo123' },
    { username: 'dealer_mike', password: 'demo123' },
    { username: 'investor_emma', password: 'demo123' },
  ];

  for (const user of demoUsers) {
    const hashedPassword = await hashPassword(user.password);
    
    await db
      .update(users)
      .set({ password: hashedPassword })
      .where(eq(users.username, user.username));
    
    console.log(`✓ Updated password for ${user.username}`);
  }
  
  console.log("\nDemo accounts ready!");
  console.log("Login with any of these:");
  console.log("  Username: collector_john | Password: demo123");
  console.log("  Username: antique_sarah | Password: demo123");
  console.log("  Username: dealer_mike | Password: demo123");
  console.log("  Username: investor_emma | Password: demo123");
  
  process.exit(0);
}

createDemoPasswords().catch(console.error);
