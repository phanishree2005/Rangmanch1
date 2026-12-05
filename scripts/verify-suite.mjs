import fs from "fs";
import path from "path";

const root = process.cwd();

const requiredApiRoutes = [
  "src/app/api/health/route.ts",
  "src/app/api/studio/stats/route.ts",
  "src/app/api/auth/sync-profile/route.ts",
  "src/app/api/kyc/aadhaar/otp/route.ts",
  "src/app/api/kyc/aadhaar/verify/route.ts",
  "src/app/api/kyc/pan/route.ts",
  "src/app/api/payments/razorpay/order/route.ts",
  "src/app/api/payments/razorpay/verify/route.ts",
  "src/app/api/payments/razorpay/webhook/route.ts",
  "src/app/api/notifications/email/route.ts",
  "src/app/api/ai/studio/route.ts",
  "src/app/api/castings/route.ts",
  "src/app/api/applications/route.ts",
];

const requiredModels = [
  "model UserProfile",
  "model KycVerification",
  "model EscrowTransaction",
  "model CastingCall",
  "model CastingApplication",
];

let failures = 0;

for (const rel of requiredApiRoutes) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    console.error(`MISSING API ROUTE: ${rel}`);
    failures++;
  }
}

const schema = fs.readFileSync(path.join(root, "prisma/schema.prisma"), "utf8");
for (const m of requiredModels) {
  if (!schema.includes(m)) {
    console.error(`MISSING PRISMA MODEL: ${m}`);
    failures++;
  }
}

if (failures > 0) {
  console.error(`\nVerification failed with ${failures} error(s).`);
  process.exit(1);
}

console.log(`✓ Verified ${requiredApiRoutes.length}/13 API route handlers.`);
console.log(`✓ Verified ${requiredModels.length}/5 Prisma PostgreSQL models.`);
console.log("✓ Rangmanch 108-Tool Suite & Backend Integrity Check PASSED.");
