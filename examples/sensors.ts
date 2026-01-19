/**
 * Sensor data example for the Whooktown SDK
 */
import { WhooktownClient, Status, Activity, isUnauthorized } from '../src/index.js';

async function main() {
  const token = process.env.WHOOKTOWN_TOKEN;
  if (!token) {
    console.error('WHOOKTOWN_TOKEN environment variable is required');
    process.exit(1);
  }

  const client = new WhooktownClient({ token });

  try {
    // Send data for a data center building
    await client.sensors.send({
      id: 'dc-001',
      status: Status.Online,
      activity: Activity.Normal,
      cpuUsage: 75,
      ramUsage: 60,
      networkTraffic: 45,
      activeConnections: 1250,
      temperature: 42,
      alertLevel: 'normal',
    });
    console.log('Data center status sent');

    // Send data for a windmill building
    await client.sensors.send({
      id: 'wind-001',
      status: Status.Online,
      activity: Activity.Fast,
    });
    console.log('Windmill status sent');

    // Send data for a bank building
    await client.sensors.send({
      id: 'bank-001',
      status: Status.Online,
      quantity: 'full',
      amount: 1500000,
    });
    console.log('Bank status sent');

    // Send data for a tower with LED text
    await client.sensors.send({
      id: 'tower-001',
      status: Status.Online,
      towerText: 'SYSTEM OK',
    });
    console.log('Tower status sent');

    // Send data for an arcade building
    await client.sensors.send({
      id: 'arcade-001',
      status: Status.Online,
      dancerEnabled: true,
      musicEnabled: true,
      signText: 'ARCADE',
    });
    console.log('Arcade status sent');

    console.log('All sensor data sent successfully!');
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
