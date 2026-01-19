/**
 * Workflow example for the Whooktown SDK
 */
import {
  WhooktownClient,
  createInputNode,
  createOutputNode,
  createSelectNode,
  createOrNode,
  withLatch,
  isUnauthorized,
} from '../src/index.js';

async function main() {
  const token = process.env.WHOOKTOWN_TOKEN;
  if (!token) {
    console.error('WHOOKTOWN_TOKEN environment variable is required');
    process.exit(1);
  }

  const client = new WhooktownClient({ token });

  try {
    // List available operations
    const operations = await client.workflow.getOperations();
    console.log('Available operations:', Object.keys(operations));

    // Create a workflow that aggregates status from two sensors
    // If either sensor is critical, the output (pyramid) becomes critical
    const workflow = await client.workflow.create({
      name: 'Status Aggregator',
      graph: {
        // Input nodes - read status from sensors
        input1: createInputNode('input1', 'sensor-uuid-1'),
        input2: createInputNode('input2', 'sensor-uuid-2'),

        // OR node - true if any input is critical
        anyCritical: createOrNode('anyCritical', ['input1', 'input2']),

        // Select node - output critical if any is critical, else online
        select: createSelectNode(
          'select',
          ['anyCritical'],
          ['critical', 'online'],
          ['true']
        ),

        // Output node with latch - once critical, stays critical until manual reset
        output: withLatch(
          createOutputNode('output', 'pyramid-uuid', ['select']),
          'critical'
        ),
      },
      enabled: true,
    });

    console.log(`Workflow created: ${workflow.id}`);
    console.log(`  Name: ${workflow.name}`);
    console.log(`  Enabled: ${workflow.enabled}`);

    // List all workflows
    const workflows = await client.workflow.list();
    console.log(`\nTotal workflows: ${workflows.length}`);
    for (const wf of workflows) {
      console.log(`  - ${wf.name} (${wf.id}) - ${wf.enabled ? 'enabled' : 'disabled'}`);
    }

    // Disable the workflow
    await client.workflow.disable(workflow.id);
    console.log(`\nWorkflow ${workflow.id} disabled`);

    // Delete the workflow
    await client.workflow.delete(workflow.id);
    console.log(`Workflow ${workflow.id} deleted`);

    console.log('\nDone!');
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
