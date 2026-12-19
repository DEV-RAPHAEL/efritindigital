import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: 'jttowcg7',
    dataset: 'production'
  },
  project: {
    basePath: '/admin'
  },
  studioHost: 'efritindigital',
  deployment: {
    appId: 'mzrozxmzq462dak2suavalww'
  }
});
