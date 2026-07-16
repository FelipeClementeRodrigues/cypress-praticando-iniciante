const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: '7b1wgx',
  allowCypressEnv: false,

  e2e: {
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: {
      charts: true,
      reportTitle: "Projeto do curso de Cypress",
      reportPageTitle: 'Projeto do curso de Cypress',
    },
    baseUrl: "https://www.automationpratice.com.br/",
    defaultCommandTimeout: 5000,
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
    },
  },
});
