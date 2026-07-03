const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
  let bupa;

  try {
    bupa = await cds.connect.to('API_BUSINESS_PARTNER');
  } catch (error) {
    console.warn('API_BUSINESS_PARTNER destination not configured. BusinessPartners service disabled.');
  }

  this.on('READ', 'BusinessPartners', async (req) => {
    if (!bupa) {
      return [];
    }

    return bupa.run(req.query);
  });
});