// Removes the overrides from remove-wrapped.js, Discord goes back to normal.

(() => {
  const runtimes = [];
  webpackChunkdiscord_app.push([[Symbol()], {}, (r) => runtimes.push(r)]);
  webpackChunkdiscord_app.pop();

  let store;
  for (const req of runtimes) {
    for (const id in req.m) {
      if (!String(req.m[id]).includes('displayName="ApexExperimentStore"')) continue;
      store = Object.values(req(id)).find((v) => v?.getName?.() === "ApexExperimentStore");
      if (store) break;
    }
    if (store) break;
  }

  if (!store) {
    console.error("ApexExperimentStore not found");
    return;
  }

  const experiments = [
    "2026-12-account-popout-cleanup",
    "2026-09-build-a-bear",
    "2026-09-build-a-bear-cards",
    "2026-11-checkpoint-intro",
  ];

  for (const experimentName of experiments) {
    store._dispatcher.dispatch({ type: "APEX_EXPERIMENT_OVERRIDE_DELETE", experimentName });
  }

  console.log("undone");
})();
