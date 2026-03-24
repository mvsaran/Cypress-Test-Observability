const cypress = require('cypress');

async function runTests() {
  // Use environment variable CYPRESS_RUNS or default to 3
  const runs = process.env.CYPRESS_RUNS ? parseInt(process.env.CYPRESS_RUNS) : 3;

  console.log(`🚀 Starting Test Observability Flakiness Engine (${runs} runs)`);

  for (let i = 0; i < runs; i++) {
    console.log(`\n--- Run ${i + 1} of ${runs} ---`);
    try {
        await cypress.run({
            quiet: true
        });
    } catch(err) {
        console.error('Run failed:', err);
    }
  }
  
  console.log('\n✅ All runs completed. You can now generate the report.');
}

runTests();
