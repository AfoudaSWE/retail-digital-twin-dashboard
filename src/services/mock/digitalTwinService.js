import { seededRandom, randomInRange } from './helpers';
import { ZONES } from '../../constants';

// Generate deterministic customer positions
function generateCustomers(count, seed) {
  const rng = seededRandom(seed);
  const zonePositions = {
    entrance: { x: [380, 420], y: [520, 560] },
    electronics: { x: [50, 250], y: [50, 200] },
    mobile: { x: [300, 500], y: [50, 200] },
    accessories: { x: [550, 750], y: [50, 200] },
    promo: { x: [50, 250], y: [250, 380] },
    checkout: { x: [300, 750], y: [350, 450] },
    service: { x: [550, 750], y: [250, 330] },
    storage: { x: [50, 150], y: [400, 480] },
    exit: { x: [380, 420], y: [520, 560] },
  };

  const zoneIds = Object.keys(zonePositions);
  return Array.from({ length: count }, (_, i) => {
    const zoneId = zoneIds[randomInRange(0, zoneIds.length - 2, rng)]; // exclude exit usually
    const pos = zonePositions[zoneId];
    return {
      id: `CUST-${String(1000 + i)}`,
      x: randomInRange(pos.x[0], pos.x[1], rng),
      y: randomInRange(pos.y[0], pos.y[1], rng),
      zone: zoneId,
      dwellTime: randomInRange(30, 900, rng),
      zonesVisited: randomInRange(1, 5, rng),
      queueStatus: zoneId === 'checkout' ? (rng() > 0.5 ? 'waiting' : 'being_served') : null,
      visitDuration: randomInRange(120, 2400, rng),
      type: 'customer',
    };
  });
}

function generateStaff(seed) {
  const rng = seededRandom(seed + 500);
  const staffZones = ['electronics', 'mobile', 'accessories', 'checkout', 'checkout', 'service', 'promo'];
  const names = ['Ahmed H.', 'Fatma A.', 'Omar K.', 'Nour I.', 'Sara M.', 'Hassan R.', 'Layla S.'];
  const zonePositions = {
    electronics: { x: [100, 200], y: [80, 160] },
    mobile: { x: [350, 450], y: [80, 160] },
    accessories: { x: [600, 700], y: [80, 160] },
    promo: { x: [100, 200], y: [280, 340] },
    checkout: { x: [400, 650], y: [370, 430] },
    service: { x: [620, 700], y: [270, 310] },
  };

  return staffZones.map((zone, i) => {
    const pos = zonePositions[zone];
    return {
      id: `STAFF-${i + 1}`,
      name: names[i],
      x: randomInRange(pos.x[0], pos.x[1], rng),
      y: randomInRange(pos.y[0], pos.y[1], rng),
      zone,
      type: 'staff',
    };
  });
}

export function getDigitalTwinState(storeId = 'cfc', tick = 0) {
  const seed = storeId.charCodeAt(0) * 1000 + tick;
  const customerCount = 25 + Math.round(Math.sin(tick / 10) * 8);
  const customers = generateCustomers(Math.max(10, customerCount), seed);
  const staff = generateStaff(seed);

  const rng = seededRandom(seed + 999);

  const zoneOccupancy = {};
  ZONES.forEach(z => {
    const count = customers.filter(c => c.zone === z.id).length;
    zoneOccupancy[z.id] = {
      ...z,
      currentCount: count,
      utilization: parseFloat((count / z.capacity * 100).toFixed(0)),
      visitorsToday: randomInRange(40, 300, rng),
      avgDwell: randomInRange(120, 600, rng),
      engagementRate: parseFloat((rng() * 40 + 30).toFixed(1)),
      conversion: parseFloat((rng() * 25 + 8).toFixed(1)),
      salesGenerated: randomInRange(8000, 120000, rng),
      assignedStaff: staff.filter(s => s.zone === z.id).length,
      alerts: rng() > 0.7 ? 1 : 0,
    };
  });

  const posTerminals = [
    { id: 'pos-01', x: 350, y: 390, status: 'busy', queueLength: randomInRange(1, 4, rng) },
    { id: 'pos-02', x: 450, y: 390, status: 'busy', queueLength: randomInRange(0, 5, rng) },
    { id: 'pos-03', x: 550, y: 390, status: tick % 20 > 15 ? 'offline' : 'busy', queueLength: randomInRange(0, 3, rng) },
    { id: 'pos-04', x: 650, y: 390, status: 'idle', queueLength: 0 },
  ];

  const cameras = [
    { id: 'cam-01', x: 30, y: 30, status: 'online', zone: 'electronics' },
    { id: 'cam-02', x: 280, y: 30, status: 'online', zone: 'mobile' },
    { id: 'cam-03', x: 530, y: 30, status: 'online', zone: 'accessories' },
    { id: 'cam-04', x: 30, y: 230, status: 'online', zone: 'promo' },
    { id: 'cam-05', x: 530, y: 230, status: 'online', zone: 'service' },
    { id: 'cam-06', x: 280, y: 340, status: tick % 30 > 25 ? 'offline' : 'online', zone: 'checkout' },
    { id: 'cam-07', x: 400, y: 530, status: 'online', zone: 'entrance' },
  ];

  const shelves = [
    { id: 'sh-01', x: 80, y: 100, w: 60, h: 15, zone: 'electronics', stock: rng() > 0.2 ? 'good' : 'low' },
    { id: 'sh-02', x: 160, y: 100, w: 60, h: 15, zone: 'electronics', stock: 'good' },
    { id: 'sh-03', x: 80, y: 150, w: 60, h: 15, zone: 'electronics', stock: rng() > 0.3 ? 'good' : 'empty' },
    { id: 'sh-04', x: 160, y: 150, w: 60, h: 15, zone: 'electronics', stock: 'good' },
    { id: 'sh-05', x: 340, y: 100, w: 60, h: 15, zone: 'mobile', stock: 'good' },
    { id: 'sh-06', x: 420, y: 100, w: 60, h: 15, zone: 'mobile', stock: rng() > 0.4 ? 'good' : 'low' },
    { id: 'sh-07', x: 340, y: 150, w: 60, h: 15, zone: 'mobile', stock: 'good' },
    { id: 'sh-08', x: 420, y: 150, w: 60, h: 15, zone: 'mobile', stock: 'good' },
    { id: 'sh-09', x: 590, y: 100, w: 60, h: 15, zone: 'accessories', stock: rng() > 0.5 ? 'good' : 'low' },
    { id: 'sh-10', x: 670, y: 100, w: 60, h: 15, zone: 'accessories', stock: 'good' },
    { id: 'sh-11', x: 590, y: 150, w: 60, h: 15, zone: 'accessories', stock: rng() > 0.6 ? 'good' : 'empty' },
    { id: 'sh-12', x: 670, y: 150, w: 60, h: 15, zone: 'accessories', stock: 'good' },
    { id: 'sh-13', x: 80, y: 290, w: 80, h: 15, zone: 'promo', stock: 'good' },
    { id: 'sh-14', x: 180, y: 290, w: 60, h: 15, zone: 'promo', stock: 'good' },
  ];

  return {
    customers,
    staff,
    zoneOccupancy,
    posTerminals,
    cameras,
    shelves,
    totalInside: customers.length,
    timestamp: new Date().toISOString(),
  };
}

export function generateLiveEvents(tick = 0) {
  const rng = seededRandom(tick * 777);
  const eventTypes = [
    { type: 'customer_enter', message: 'Customer entered store', icon: 'log-in', color: '#10b981' },
    { type: 'customer_exit', message: 'Customer exited store', icon: 'log-out', color: '#6b7280' },
    { type: 'zone_move', message: 'Customer moved to Mobile Zone', icon: 'move', color: '#3b82f6' },
    { type: 'queue_alert', message: 'Queue threshold exceeded at POS-02', icon: 'alert-triangle', color: '#f59e0b' },
    { type: 'pos_available', message: 'POS-01 became available', icon: 'check-circle', color: '#10b981' },
    { type: 'stock_critical', message: 'AirPods Pro stock at critical level (3 units)', icon: 'package', color: '#ef4444' },
    { type: 'staff_move', message: 'Staff member entered Checkout Zone', icon: 'user', color: '#8b5cf6' },
    { type: 'payment_complete', message: 'Payment completed at POS-01 — EGP 12,450', icon: 'credit-card', color: '#10b981' },
  ];

  const count = randomInRange(1, 3, rng);
  const events = [];
  for (let i = 0; i < count; i++) {
    const evt = eventTypes[randomInRange(0, eventTypes.length - 1, rng)];
    events.push({
      id: `EVT-${tick}-${i}`,
      ...evt,
      timestamp: new Date().toISOString(),
    });
  }
  return events;
}
