// Static assets only. Pass dist explicitly to cf.
export default {
  worker: {
    name: "pg-skyline-outlaws",
    compatibilityDate: "2026-11-10",
    workersDev: true,
    assets: {
      notFoundHandling: "single-page-application"
    }
  }
};
