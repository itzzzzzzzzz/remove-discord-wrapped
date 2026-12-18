// Turns off Discord Checkpoint ("Wrapped") and brings your activity back in the profile popout.
// Paste into the Discord console (Ctrl+Shift+I -> Console) and press Enter.

(() => {
  // Discord loads a few webpack runtimes, grab all of them
  const runtimes = [];
  webpackChunkdiscord_app.push([[Symbol()], {}, (r) => runtimes.push(r)]);
  webpackChunkdiscord_app.pop();

  // the store that decides which experiment variant you get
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
    console.error("ApexExperimentStore not found, Discord probably changed something");
    return;
  }

  const overrides = {
    "2026-12-account-popout-cleanup": 1, // variant 2 hides your activity, 1 keeps the new popout but shows it
    "2026-09-build-a-bear": 0, // Checkpoint itself
    "2026-09-build-a-bear-cards": 0,
    "2026-11-checkpoint-intro": 0,
  };

  for (const [experimentName, variantId] of Object.entries(overrides)) {
    store._dispatcher.dispatch({ type: "APEX_EXPERIMENT_OVERRIDE_CREATE", experimentName, variantId });
  }

  console.log("done. Checkpoint is off and your activity is back");
})();
