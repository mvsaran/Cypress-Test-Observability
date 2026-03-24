import './commands';
import './observability/collector';
import './observability/stepTracker';
import './observability/networkTracker';
import './observability/uiMetrics';

// We want to clear the previous report on the first test run,
// unless we are in a multi-run loop. But since we use Cypress.env('runs'), let's manage it carefully.
