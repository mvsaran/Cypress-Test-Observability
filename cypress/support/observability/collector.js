window.observabilityData = {
    journeyName: "",
    startTime: 0,
    totalTime: 0,
    steps: [],
    commands: [],
    network: [],
    uiMetrics: [],
    status: "Passed",
    failureReason: null
  };
  
  export const getObservabilityData = () => window.observabilityData;
  
  beforeEach(() => {
     window.observabilityData = {
        journeyName: Cypress.currentTest.title,
        startTime: Date.now(),
        totalTime: 0,
        steps: [],
        commands: [],
        network: [],
        uiMetrics: [],
        status: "Passed",
        failureReason: null
     };
  });
  
  Cypress.on('command:start', (cmd) => {
     // Skip custom tracking commands to avoid noise
     if(['startStep', 'endStep', 'task', 'log', 'then'].includes(cmd.attributes.name)) return;
     
     const args = Array.isArray(cmd.attributes.args) ? cmd.attributes.args : [cmd.attributes.args];
     const selectorOrUrl = args.length > 0 && typeof args[0] === 'string' ? args[0] : null;
     
     window.observabilityData.commands.push({
        id: cmd.attributes.id,
        name: cmd.attributes.name,
        selector: selectorOrUrl,
        startTime: Date.now(),
        endTime: null,
        duration: null,
        status: 'started'
     });
  });
  
  Cypress.on('command:end', (cmd) => {
     const trackedCmd = window.observabilityData.commands.find(c => c.id === cmd.attributes.id);
     if(trackedCmd) {
        trackedCmd.endTime = Date.now();
        trackedCmd.duration = trackedCmd.endTime - trackedCmd.startTime;
        trackedCmd.status = 'passed';
     }
  });
  
  Cypress.on('fail', (err, runnable) => {
     window.observabilityData.status = "Failed";
     window.observabilityData.failureReason = err.message;
  
     const cmds = window.observabilityData.commands;
     if(cmds.length) {
        cmds[cmds.length-1].status = 'failed';
        cmds[cmds.length-1].endTime = Date.now();
        cmds[cmds.length-1].duration = cmds[cmds.length-1].endTime - cmds[cmds.length-1].startTime;
     }

     const openSteps = window.observabilityData.steps.filter(s => s.status === 'started');
     if(openSteps.length > 0) {
        const lastStep = openSteps[openSteps.length-1];
        lastStep.status = 'failed';
        lastStep.endTime = Date.now();
        lastStep.duration = lastStep.endTime - lastStep.startTime;
     }
  
     throw err; 
  });
  
  afterEach(() => {
     window.observabilityData.totalTime = Date.now() - window.observabilityData.startTime;
     const data = JSON.parse(JSON.stringify(window.observabilityData));
     cy.task('saveObservabilityReport', data);
  });
