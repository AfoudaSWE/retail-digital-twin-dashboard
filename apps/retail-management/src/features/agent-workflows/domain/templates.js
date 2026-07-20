import { createWorkflowNode } from './catalog';

const build = (id, name, description, types, eventType) => {
  const nodes = types.map((type, index) => {
    const node = createWorkflowNode(type, { x: 80 + index * 260, y: 160 + (index % 2) * 50 });
    node.id = `${id}_${index}`;
    if (index === 0 && eventType) node.data.config.eventType = eventType;
    return node;
  });
  return { id, name, description, nodes, edges:nodes.slice(1).map((node,index)=>({ id:`${id}_e${index}`, source:nodes[index].id, target:node.id, type:'smoothstep', animated:false })) };
};

export const WORKFLOW_TEMPLATES = [
  build('queue-congestion','Queue Congestion Response','Analyze congestion, obtain approval, and create an operations task.',['retailEventTrigger','getQueueMetrics','if','queueOptimizationAgent','recommendOpeningCheckout','humanApproval','createOperationsTask','dashboardNotification'],'QUEUE_THRESHOLD_EXCEEDED'),
  build('low-stock','Low Stock Replenishment','Calculate cover and prepare an approved purchase request.',['inventoryEventTrigger','getProductStock','calculateDaysCover','inventoryAgent','createReorderRecommendation','if','humanApproval','createPurchaseRequest','dashboardNotification'],'LOW_STOCK_DETECTED'),
  build('branch-transfer','Branch Stock Transfer','Find and recommend a controlled inter-branch transfer.',['inventoryEventTrigger','checkStockAvailability','compareBranches','inventoryAgent','suggestBranchTransfer','humanApproval','createOperationsTask','dashboardNotification'],'OUT_OF_STOCK_DETECTED'),
  build('daily-brief','Daily Store Manager Brief','Create a daily multi-source store brief.',['scheduleTrigger','getFootfallData','getSalesMetrics','getQueueMetrics','getActiveAlerts','retailAnalystAgent','createReport','dashboardNotification']),
  build('conversion-drop','Conversion Drop Investigation','Investigate a conversion-rate decline.',['retailEventTrigger','getFootfallData','getSalesMetrics','getProductPerformance','getQueueMetrics','retailAnalystAgent','createReport','createOperationsTask'],'CONVERSION_RATE_DROPPED'),
  build('device-failure','Device Failure Response','Retry device health and escalate maintenance.',['deviceEventTrigger','getDeviceHealth','delay','if','createMaintenanceTicket','digitalTwinCommand','dashboardNotification'],'DEVICE_OFFLINE'),
  build('customer-rush','Customer Rush Simulation','Simulate a rush and generate recommended actions.',['manualTrigger','digitalTwinCommand','getLiveOccupancy','getQueueMetrics','storeOperationsAgent','generateManagerBrief','dashboardNotification']),
];
