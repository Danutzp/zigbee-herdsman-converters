const fz = require('zigbee-herdsman-converters/converters/fromZigbee');
const exposes = require('zigbee-herdsman-converters/lib/exposes');
const ea = exposes.access;

module.exports = [{
  zigbeeModel: ['SMCWA10-Z'],
  model: 'SMCWA10-Z',
  vendor: 'SMC',
  description: 'SMC Water Leak Sensor (SMCWA10-Z)',
  fromZigbee: [fz.ias_water_leak_alarm_1],
  toZigbee: [],
  exposes: [
    exposes.binary('water_leak', ea.STATE, true, false).withDescription('Water leak detected'),
    exposes.binary('tamper', ea.STATE, true, false).withDescription('Tamper alarm'),
  ],
  meta: {
    disableDefaultResponse: true,
    disableReporting: true,
  },
  configure: async (device, coordinatorEndpoint, logger) => {
    const endpoint = device.getEndpoint(1);
    try {
      await endpoint.bind('ssIasZone', coordinatorEndpoint);
      await endpoint.write('ssIasZone', { cieAddr: coordinatorEndpoint.deviceIeeeAddress });
      // Optional: enroll response if needed by device
      await endpoint.command('ssIasZone', 'enrollResponse', { enrollrspcode: 0x00, zoneid: 23 });
      logger.info(`Configured SMCWA10-Z (zone) for ${device.ieeeAddr}`);
    } catch (e) {
      logger.error(`Failed to configure SMCWA10-Z: ${e.message}`);
    }
  },
];

export default definitions;
module.exports = definitions;
