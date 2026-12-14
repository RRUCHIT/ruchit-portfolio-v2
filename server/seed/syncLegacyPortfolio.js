import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { syncLegacyPortfolio } from './legacyPortfolioSync.js';

const sync = async () => {
  await connectDB();
  try {
    const { projectResult, certificateResult } = await syncLegacyPortfolio();
    console.log(`Synced ${projectResult.matchedCount} projects and ${certificateResult.matchedCount} certificates; added ${projectResult.upsertedCount} projects and ${certificateResult.upsertedCount} certificates.`);
  } finally {
    await mongoose.connection.close();
  }
};

sync().catch((error) => {
  console.error('Legacy portfolio sync failed:', error);
  process.exitCode = 1;
});
