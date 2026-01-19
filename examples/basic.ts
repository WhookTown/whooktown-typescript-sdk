/**
 * Basic usage example for the Whooktown SDK
 */
import { WhooktownClient, Status, isUnauthorized } from '../src/index.js';

async function main() {
  // Get token from environment
  const token = process.env.WHOOKTOWN_TOKEN;
  if (!token) {
    console.error('WHOOKTOWN_TOKEN environment variable is required');
    process.exit(1);
  }

  // Create client (uses PROD by default, set WHOOKTOWN_ENV=DEV for development)
  const client = new WhooktownClient({
    token,
    timeout: 30000,
  });

  try {
    // Check token validity
    const tokenInfo = await client.auth.checkToken(token);
    console.log(`Authenticated as account: ${tokenInfo.account_id}`);

    // Get quota info
    const quota = await client.ui.getQuota();
    console.log(
      `Plan: ${quota.plan}, Layouts: ${quota.layouts.used}/${quota.layouts.max}`
    );

    // List connected scenes
    const scenes = await client.ui.listScenes();
    console.log(`Connected scenes: ${scenes.length}`);
    for (const scene of scenes) {
      console.log(`  - Scene ${scene.scene_id} (layout: ${scene.layout_id})`);
    }

    console.log('Done!');
  } catch (error) {
    if (isUnauthorized(error)) {
      console.error('Invalid or expired token');
    } else {
      console.error('Error:', error);
    }
    process.exit(1);
  }
}

main();
