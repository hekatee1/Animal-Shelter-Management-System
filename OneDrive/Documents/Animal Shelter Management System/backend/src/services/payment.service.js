/**
 * Placeholder service for Esewa/Khalti integration.
 * Implement gateway SDK calls or REST requests here when credentials are available.
 */
const initiateEsewaPayment = async (payload) => {
  // TODO: Integrate with Esewa payment gateway
  return {
    gateway: 'esewa',
    status: 'pending',
    referenceId: `ESEWA-${Date.now()}`,
    payload,
  };
};

const initiateKhaltiPayment = async (payload) => {
  // TODO: Integrate with Khalti payment gateway
  return {
    gateway: 'khalti',
    status: 'pending',
    referenceId: `KHALTI-${Date.now()}`,
    payload,
  };
};

module.exports = {
  initiateEsewaPayment,
  initiateKhaltiPayment,
};

