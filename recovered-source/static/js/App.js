import React, { useState, useMemo, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { db } from './firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';

// Define fixed milestone order
const milestoneOrder = [
  'Contract Won to Decision Delivery',
  'RDC to Decision Delivery',
  'Ready to Schedule to Decision Delivery',
  'System Access to Decision Delivery',
  'Training Complete to Decision Delivery',
];

// Simple Card components
const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-lg shadow-md border ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children, className = "" }) => (
  <div className={`px-6 py-4 border-b border-gray-200 ${className}`}>
    {children}
  </div>
);

const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>
    {children}
  </h3>
);

const CardContent = ({ children, className = "" }) => (
  <div className={`px-6 py-4 ${className}`}>
    {children}
  </div>
);

const AccorInteractiveAnalyzer = () => {
  // State definitions with default values
  const [targetTracking, setTargetTracking] = useState({
    deliveryTarget2025: 1000,
    completedTillStartDate: 200,
  });

  const [deliveryMetrics, setDeliveryMetrics] = useState({
    'Contract Won to Decision Delivery': { mean: 219.4, p50: 201, p15: 113.3, p30: 226.6 },
    'RDC to Decision Delivery': { mean: 77.9, p50: 61, p15: 49.3, p30: 98.6 },
    'Ready to Schedule to Decision Delivery': { mean: 116.2, p50: 97, p15: 62.4, p30: 124.8 },
    'System Access to Decision Delivery': { mean: 85.7, p50: 64, p15: 61.1, p30: 122.2 },
    'Training Complete to Decision Delivery': { mean: 50.6, p50: 33, p15: 50.3, p30: 100.6 },
  });

  const [pipelineData, setPipelineData] = useState({
    'Contract Won to Decision Delivery': 82,
    'RDC to Decision Delivery': 46,
    'Ready to Schedule to Decision Delivery': 58,
    'System Access to Decision Delivery': 90,
    'Training Complete to Decision Delivery': 136,
  });

  const [goodFor2025Data, setGoodFor2025Data] = useState({
    'Contract Won to Decision Delivery': 40,
    'RDC to Decision Delivery': 25,
    'Ready to Schedule to Decision Delivery': 30,
    'System Access to Decision Delivery': 45,
    'Training Complete to Decision Delivery': 70,
  });

  const [futureContracts, setFutureContracts] = useState({});

  const [startDate, setStartDate] = useState('2025-08-01');

  // Default values for fallback
  const defaultValues = {
    targetTracking: {
      deliveryTarget2025: 1000,
      completedTillStartDate: 200,
    },
    deliveryMetrics: {
      'Contract Won to Decision Delivery': { mean: 219.4, p50: 201, p15: 113.3, p30: 226.6 },
      'RDC to Decision Delivery': { mean: 77.9, p50: 61, p15: 49.3, p30: 98.6 },
      'Ready to Schedule to Decision Delivery': { mean: 116.2, p50: 97, p15: 62.4, p30: 124.8 },
      'System Access to Decision Delivery': { mean: 85.7, p50: 64, p15: 61.1, p30: 122.2 },
      'Training Complete to Decision Delivery': { mean: 50.6, p50: 33, p15: 50.3, p30: 100.6 },
    },
    pipelineData: {
      'Contract Won to Decision Delivery': 82,
      'RDC to Decision Delivery': 46,
      'Ready to Schedule to Decision Delivery': 58,
      'System Access to Decision Delivery': 90,
      'Training Complete to Decision Delivery': 136,
    },
    goodFor2025Data: {
      'Contract Won to Decision Delivery': 40,
      'RDC to Decision Delivery': 25,
      'Ready to Schedule to Decision Delivery': 30,
      'System Access to Decision Delivery': 45,
      'Training Complete to Decision Delivery': 70,
    },
    futureContracts: {},
    startDate: '2025-08-01',
  };

  // Load data from Firestore on component mount
  useEffect(() => {
    const loadDataFromFirestore = async () => {
      try {
        const userId = 'user123'; // Replace with actual user ID (e.g., from Firebase Auth)
        const docRef = doc(db, 'users', userId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setTargetTracking(data.targetTracking || defaultValues.targetTracking);
          setDeliveryMetrics(data.deliveryMetrics || defaultValues.deliveryMetrics);
          setPipelineData(data.pipelineData || defaultValues.pipelineData);
          setGoodFor2025Data(data.goodFor2025Data || defaultValues.goodFor2025Data);
          setFutureContracts(data.futureContracts || defaultValues.futureContracts);
          setStartDate(data.startDate || defaultValues.startDate);
        }
      } catch (error) {
        console.error('Error loading data from Firestore:', error);
        alert('Failed to load data from Firestore.');
      }
    };

    loadDataFromFirestore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save data to Firestore
  const saveValues = async () => {
    try {
      const userId = 'user123'; // Replace with actual user ID (e.g., from Firebase Auth)
      const docRef = doc(db, 'users', userId);
      await setDoc(docRef, {
        targetTracking,
        deliveryMetrics,
        pipelineData,
        goodFor2025Data,
        futureContracts,
        startDate,
      });
      alert('Values saved to Firestore successfully!');
    } catch (error) {
      console.error('Error saving data to Firestore:', error);
      alert('Failed to save data to Firestore.');
    }
  };

  // Load data from Firestore (triggered by button)
  const loadValues = async () => {
    try {
      const userId = 'user123'; // Replace with actual user ID
      const docRef = doc(db, 'users', userId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setTargetTracking(data.targetTracking || defaultValues.targetTracking);
        setDeliveryMetrics(data.deliveryMetrics || defaultValues.deliveryMetrics);
        setPipelineData(data.pipelineData || defaultValues.pipelineData);
        setGoodFor2025Data(data.goodFor2025Data || defaultValues.goodFor2025Data);
        setFutureContracts(data.futureContracts || defaultValues.futureContracts);
        setStartDate(data.startDate || defaultValues.startDate);
        alert('Saved values loaded from Firestore successfully!');
      } else {
        alert('No saved data found in Firestore.');
      }
    } catch (error) {
      console.error('Error loading data from Firestore:', error);
      alert('Failed to load data from Firestore.');
    }
  };

  // Generate months from start date for Future Contracts
  const generateMonthsFromStartDate = (startDate, numMonths = 12) => {
    const months = [];
    const baseDate = new Date(startDate);
    
    for (let i = 0; i < numMonths; i++) {
      const currentDate = new Date(baseDate);
      currentDate.setMonth(baseDate.getMonth() + i);
      
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const month = monthNames[currentDate.getMonth()];
      const year = currentDate.getFullYear().toString().slice(-2);
      const monthKey = `${month}-${year}`;
      
      months.push(monthKey);
    }
    
    return months;
  };

  // Helper function to add days to date and format as month-year
  const addDaysToDate = (dateStr, days) => {
    const date = new Date(dateStr);
    date.setDate(date.getDate() + Math.round(days));
    return date;
  };

  const formatMonthYear = (date) => {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear().toString().slice(-2);
    return `${month}-${year}`;
  };

  // Calculate delivery schedule with milestone grouping + Future Contracts
  const deliverySchedule = useMemo(() => {
    const schedule = {};
    const goodFor2025Schedule = {};
    const deliveryDetails = [];
    const milestoneGroups = {};

    // Process pipeline data in milestoneOrder
    milestoneOrder.forEach((milestone) => {
      const totalProperties = pipelineData[milestone] || 0;
      if (totalProperties > 0) {
        const metrics = deliveryMetrics[milestone] || { p50: 0, p15: 0, p30: 0 };
        const milestoneShort = milestone.replace(' to Decision Delivery', '');
        const goodFor2025Properties = goodFor2025Data[milestone] || 0;

        const p50Properties = Math.round(totalProperties * 0.50);
        const p15Properties = Math.round(totalProperties * 0.15);
        const p30Properties = totalProperties - p50Properties - p15Properties;

        const goodFor2025_p50 = Math.round(goodFor2025Properties * 0.50);
        const goodFor2025_p15 = Math.round(goodFor2025Properties * 0.15);
        const goodFor2025_p30 = goodFor2025Properties - goodFor2025_p50 - goodFor2025_p15;

        const distributions = [
          {
            sequence: '1st (50%)',
            properties: p50Properties,
            goodFor2025: goodFor2025_p50,
            days: metrics.p50,
            color: '#4CAF50',
          },
          {
            sequence: '2nd (15%)',
            properties: p15Properties,
            goodFor2025: goodFor2025_p15,
            days: metrics.p50 + metrics.p15,
            color: '#FF9800',
          },
          {
            sequence: '3rd (30%)',
            properties: p30Properties,
            goodFor2025: goodFor2025_p30,
            days: metrics.p50 + metrics.p15 + metrics.p30,
            color: '#f44336',
          },
        ];

        const milestoneDetails = [];
        let milestoneTotal = 0;
        let milestoneGoodFor2025Total = 0;

        distributions.forEach(({ sequence, properties, goodFor2025, days, color }) => {
          if (properties > 0 || goodFor2025 > 0) {
            const deliveryDate = addDaysToDate(startDate, days);
            const deliveryMonth = formatMonthYear(deliveryDate);

            if (!schedule[deliveryMonth]) {
              schedule[deliveryMonth] = 0;
            }
            if (!goodFor2025Schedule[deliveryMonth]) {
              goodFor2025Schedule[deliveryMonth] = 0;
            }
            schedule[deliveryMonth] += properties;
            goodFor2025Schedule[deliveryMonth] += goodFor2025;
            milestoneTotal += properties;
            milestoneGoodFor2025Total += goodFor2025;

            const detail = {
              milestone: milestoneShort,
              sequence,
              propertyCount: properties,
              goodFor2025Count: goodFor2025,
              deliveryDays: Math.round(days),
              deliveryMonth,
              deliveryDate: deliveryDate.toLocaleDateString(),
              color,
            };

            milestoneDetails.push(detail);
            deliveryDetails.push(detail);
          }
        });

        milestoneGroups[milestoneShort] = {
          details: milestoneDetails,
          total: milestoneTotal,
          goodFor2025Total: milestoneGoodFor2025Total,
        };
      }
    });

    // Process Future Contracts
    const contractWonMetrics = deliveryMetrics['Contract Won to Decision Delivery'] || { p50: 201, p15: 113.3, p30: 226.6 };
    const futureContractDetails = [];
    let futureContractTotal = 0;
    let futureContractGoodFor2025Total = 0;

    Object.entries(futureContracts).forEach(([month, data]) => {
      if (data && (data.total > 0 || data.goodFor2025 > 0)) {
        const totalProperties = data.total || 0;
        const goodFor2025Properties = data.goodFor2025 || 0;

        const contractDate = new Date(`01-${month}`);

        const p50Properties = Math.round(totalProperties * 0.50);
        const p15Properties = Math.round(totalProperties * 0.15);
        const p30Properties = totalProperties - p50Properties - p15Properties;

        const goodFor2025_p50 = Math.round(goodFor2025Properties * 0.50);
        const goodFor2025_p15 = Math.round(goodFor2025Properties * 0.15);
        const goodFor2025_p30 = goodFor2025Properties - goodFor2025_p50 - goodFor2025_p15;

        const distributions = [
          {
            sequence: '1st (50%)',
            properties: p50Properties,
            goodFor2025: goodFor2025_p50,
            days: contractWonMetrics.p50,
            color: '#4CAF50',
          },
          {
            sequence: '2nd (15%)',
            properties: p15Properties,
            goodFor2025: goodFor2025_p15,
            days: contractWonMetrics.p50 + contractWonMetrics.p15,
            color: '#FF9800',
          },
          {
            sequence: '3rd (30%)',
            properties: p30Properties,
            goodFor2025: goodFor2025_p30,
            days: contractWonMetrics.p50 + contractWonMetrics.p15 + contractWonMetrics.p30,
            color: '#f44336',
          },
        ];

        distributions.forEach(({ sequence, properties, goodFor2025, days, color }) => {
          if (properties > 0 || goodFor2025 > 0) {
            const deliveryDate = addDaysToDate(contractDate.toISOString().split('T')[0], days);
            const deliveryMonth = formatMonthYear(deliveryDate);

            if (!schedule[deliveryMonth]) {
              schedule[deliveryMonth] = 0;
            }
            if (!goodFor2025Schedule[deliveryMonth]) {
              goodFor2025Schedule[deliveryMonth] = 0;
            }
            schedule[deliveryMonth] += properties;
            goodFor2025Schedule[deliveryMonth] += goodFor2025;
            futureContractTotal += properties;
            futureContractGoodFor2025Total += goodFor2025;

            const detail = {
              milestone: `Future Contract (${month})`,
              sequence,
              propertyCount: properties,
              goodFor2025Count: goodFor2025,
              deliveryDays: Math.round(days),
              deliveryMonth,
              deliveryDate: deliveryDate.toLocaleDateString(),
              color,
              contractMonth: month,
            };

            futureContractDetails.push(detail);
            deliveryDetails.push(detail);
          }
        });
      }
    });

    if (futureContractDetails.length > 0) {
      milestoneGroups['Future Contracts'] = {
        details: futureContractDetails,
        total: futureContractTotal,
        goodFor2025Total: futureContractGoodFor2025Total,
      };
    }

    // Sort deliveryDetails by delivery date
    deliveryDetails.sort((a, b) => new Date(a.deliveryDate) - new Date(b.deliveryDate));

    return { schedule, goodFor2025Schedule, details: deliveryDetails, milestoneGroups };
  }, [pipelineData, goodFor2025Data, deliveryMetrics, futureContracts, startDate]);

  // Calculate monthly capacity with cumulative totals
  const monthlyCapacityAnalysis = useMemo(() => {
    const { schedule, goodFor2025Schedule } = deliverySchedule;
    const analysis = [];

    const allMonths = new Set([...Object.keys(schedule), ...Object.keys(goodFor2025Schedule)]);
    const deliveryMonths = Array.from(allMonths).sort((a, b) => {
      const dateA = new Date(`01-${a}`);
      const dateB = new Date(`01-${b}`);
      return dateA - dateB;
    });

    let cumulativeTotal = 0;
    let cumulativeGoodFor2025Total = 0;

    deliveryMonths.forEach((month) => {
      const deliveries = schedule[month] || 0;
      const goodFor2025Deliveries = goodFor2025Schedule[month] || 0;
      cumulativeTotal += deliveries;
      cumulativeGoodFor2025Total += goodFor2025Deliveries;

      analysis.push({
        month,
        deliveries,
        goodFor2025Deliveries,
        cumulativeTotal,
        cumulativeGoodFor2025Total,
        isActive: deliveries > 0 || goodFor2025Deliveries > 0,
      });
    });

    return analysis;
  }, [deliverySchedule]);

  // Calculate target tracking metrics
  const targetTrackingCalculations = useMemo(() => {
    const remainingProperties = targetTracking.deliveryTarget2025 - targetTracking.completedTillStartDate;
    const dec25Data = monthlyCapacityAnalysis.find((item) => item.month === 'Dec-25');
    const dec25CumulativeTotal = dec25Data ? dec25Data.cumulativeTotal : 0;
    const shortOrLess = remainingProperties - dec25CumulativeTotal;

    return {
      remainingProperties,
      dec25CumulativeTotal,
      shortOrLess,
    };
  }, [targetTracking, monthlyCapacityAnalysis]);

  // Calculate totals
  const totalPipeline = Object.values(pipelineData).reduce((sum, count) => sum + count, 0);
  const totalGoodFor2025 = Object.values(goodFor2025Data).reduce((sum, count) => sum + count, 0);
  const totalFutureContracts = Object.values(futureContracts).reduce((sum, data) => sum + (data?.total || 0), 0);
  const totalFutureContractsGood = Object.values(futureContracts).reduce((sum, data) => sum + (data?.goodFor2025 || 0), 0);
  const totalDeliveries = Object.values(deliverySchedule.schedule).reduce((sum, count) => sum + count, 0);

  // Update functions
  const updateDeliveryMetric = (milestone, field, value) => {
    const parsedValue = parseFloat(value) || 0;
    if (parsedValue < 0) return;
    setDeliveryMetrics((prev) => ({
      ...prev,
      [milestone]: {
        ...prev[milestone],
        [field]: parsedValue,
      },
    }));
  };

  const updatePipelineValue = (milestone, value) => {
    const parsedValue = parseInt(value) || 0;
    if (parsedValue < 0) return;
    setPipelineData((prev) => ({
      ...prev,
      [milestone]: parsedValue,
    }));
  };

  const updateGoodFor2025Value = (milestone, value) => {
    const parsedValue = parseInt(value) || 0;
    if (parsedValue < 0) return;
    setGoodFor2025Data((prev) => ({
      ...prev,
      [milestone]: parsedValue,
    }));
  };

  const updateTargetTracking = (field, value) => {
    const parsedValue = parseInt(value) || 0;
    if (parsedValue < 0) return;
    setTargetTracking((prev) => ({
      ...prev,
      [field]: parsedValue,
    }));
  };

  const updateFutureContract = (month, field, value) => {
    const parsedValue = parseInt(value) || 0;
    if (parsedValue < 0) return;
    
    setFutureContracts(prev => ({
      ...prev,
      [month]: {
        ...prev[month],
        [field]: parsedValue,
      }
    }));
  };

  const futureContractMonths = generateMonthsFromStartDate(startDate, 12);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Property Delivery Schedule Analyzer</h1>
        <p className="text-gray-600">Cumulative delivery timeline based on milestone completion sequence</p>
      </div>

      {/* Target Tracking Panel */}
      <Card>
        <CardHeader>
          <CardTitle>2025 Delivery Target Tracking</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 p-3 text-center">Decision Delivery Target 2025</th>
                  <th className="border border-gray-300 p-3 text-center">Completed till Start Date</th>
                  <th className="border border-gray-300 p-3 text-center">Remaining Properties</th>
                  <th className="border border-gray-300 p-3 text-center">Short or Less for Target</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 p-3 text-center bg-blue-50">
                    <input
                      type="number"
                      value={targetTracking.deliveryTarget2025}
                      onChange={(e) => updateTargetTracking('deliveryTarget2025', e.target.value)}
                      className="w-full p-3 border rounded text-center text-xl font-bold text-blue-600"
                      min="0"
                    />
                  </td>
                  <td className="border border-gray-300 p-3 text-center bg-green-50">
                    <input
                      type="number"
                      value={targetTracking.completedTillStartDate}
                      onChange={(e) => updateTargetTracking('completedTillStartDate', e.target.value)}
                      className="w-full p-3 border rounded text-center text-xl font-bold text-green-600"
                      min="0"
                    />
                  </td>
                  <td className="border border-gray-300 p-3 text-center bg-yellow-50">
                    <div className="p-3 bg-yellow-100 rounded text-center text-xl font-bold text-yellow-700 border-2 border-yellow-200">
                      {targetTrackingCalculations.remainingProperties}
                    </div>
                    <div className="text-xs text-yellow-600 mt-1">
                      (Target - Completed)
                    </div>
                  </td>
                  <td className={`border border-gray-300 p-3 text-center ${targetTrackingCalculations.shortOrLess > 0 ? 'bg-red-50' : 'bg-green-50'}`}>
                    <div className={`p-3 rounded text-center text-xl font-bold border-2 ${targetTrackingCalculations.shortOrLess > 0
                      ? 'bg-red-100 text-red-700 border-red-200'
                      : 'bg-green-100 text-green-700 border-green-200'
                      }`}>
                      {targetTrackingCalculations.shortOrLess}
                    </div>
                    <div className={`text-xs mt-1 ${targetTrackingCalculations.shortOrLess > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      (Remaining - Dec-25 Cumulative: {targetTrackingCalculations.dec25CumulativeTotal})
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 p-3 bg-gray-50 rounded">
            <div className="text-sm text-gray-600">
              <strong>Target Analysis:</strong>
              {targetTrackingCalculations.shortOrLess > 0
                ? ` You are projected to be ${targetTrackingCalculations.shortOrLess} properties short of your 2025 target.`
                : ` You are on track to meet your 2025 target with ${Math.abs(targetTrackingCalculations.shortOrLess)} properties to spare.`
              }
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configuration Panel */}
      <Card>
        <CardHeader>
          <CardTitle>Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium mb-2">Start Date (Base for Calculations)</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>
            <div className="flex gap-4">
              <button
                onClick={saveValues}
                className="px-6 py-4 bg-blue-600 text-white font-semibold rounded border hover:bg-blue-700"
                style={{
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.2s ease-in-out'
                }}
              >
                💾 Save to Firestore
              </button>
              <button
                onClick={loadValues}
                className="px-6 py-4 bg-green-600 text-white font-semibold rounded border hover:bg-green-700"
                style={{
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.2s ease-in-out'
                }}
              >
                📂 Load from Firestore
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Future Contracts Section */}
      <Card>
        <CardHeader>
          <CardTitle>Future Contracts (Monthly Contract Entry)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 p-3 bg-blue-50 rounded">
            <p className="text-sm text-blue-600">
              <strong>Note:</strong> Future contracts use "Contract Won to Decision Delivery" metrics for all calculations.
              Enter monthly contracts starting from {futureContractMonths[0]}.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 p-3 text-center">Contract Month</th>
                  <th className="border border-gray-300 p-3 text-center">Total Contracts</th>
                  <th className="border border-gray-300 p-3 text-center">Good for 2025</th>
                </tr>
              </thead>
              <tbody>
                {futureContractMonths.map((month) => (
                  <tr key={month} className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-3 text-center font-semibold">
                      {month}
                    </td>
                    <td className="border border-gray-300 p-3 text-center">
                      <input
                        type="number"
                        value={futureContracts[month]?.total || ''}
                        onChange={(e) => updateFutureContract(month, 'total', e.target.value)}
                        className="w-20 p-2 border rounded text-center text-lg font-semibold"
                        min="0"
                        placeholder="0"
                      />
                    </td>
                    <td className="border border-gray-300 p-3 text-center">
                      <input
                        type="number"
                        value={futureContracts[month]?.goodFor2025 || ''}
                        onChange={(e) => updateFutureContract(month, 'goodFor2025', e.target.value)}
                        className="w-20 p-2 border rounded text-center text-lg font-semibold bg-green-50"
                        min="0"
                        placeholder="0"
                      />
                    </td>
                  </tr>
                ))}
                <tr className="bg-purple-50 font-bold">
                  <td className="border border-gray-300 p-3 text-purple-800">TOTAL FUTURE</td>
                  <td className="border border-gray-300 p-3 text-center text-purple-800 text-xl">{totalFutureContracts}</td>
                  <td className="border border-gray-300 p-3 text-center text-green-800 text-xl">{totalFutureContractsGood}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Pipeline Properties by Current Milestone */}
      <Card>
        <CardHeader>
          <CardTitle>Pipeline Properties by Current Milestone</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 p-3 text-left">Milestone</th>
                  <th className="border border-gray-300 p-3 text-center">Total Properties Count</th>
                  <th className="border border-gray-300 p-3 text-center">Good for 2025</th>
                  <th className="border border-gray-300 p-3 text-center">Base Days (50%)</th>
                  <th className="border border-gray-300 p-3 text-center">Total Days</th>
                </tr>
              </thead>
              <tbody>
                {milestoneOrder.map((milestone) => (
                  <tr key={milestone} className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-3 font-medium">
                      {milestone.replace(' to Decision Delivery', '')}
                    </td>
                    <td className="border border-gray-300 p-3 text-center">
                      <input
                        type="number"
                        value={pipelineData[milestone] || 0}
                        onChange={(e) => updatePipelineValue(milestone, e.target.value)}
                        className="w-20 p-2 border rounded text-center text-lg font-semibold"
                        min="0"
                      />
                    </td>
                    <td className="border border-gray-300 p-3 text-center">
                      <input
                        type="number"
                        value={goodFor2025Data[milestone] || 0}
                        onChange={(e) => updateGoodFor2025Value(milestone, e.target.value)}
                        className="w-20 p-2 border rounded text-center text-lg font-semibold bg-green-50"
                        min="0"
                      />
                    </td>
                    <td className="border border-gray-300 p-3 text-center font-semibold text-green-600">
                      {Math.round(deliveryMetrics[milestone]?.p50 || 0)}
                    </td>
                    <td className="border border-gray-300 p-3 text-center font-semibold text-blue-600">
                      {Math.round((deliveryMetrics[milestone]?.p50 || 0) + (deliveryMetrics[milestone]?.p15 || 0) + (deliveryMetrics[milestone]?.p30 || 0))}
                    </td>
                  </tr>
                ))}
                <tr className="bg-blue-50 font-bold">
                  <td className="border border-gray-300 p-3 text-blue-800">PIPELINE TOTAL</td>
                  <td className="border border-gray-300 p-3 text-center text-blue-800 text-xl">{totalPipeline}</td>
                  <td className="border border-gray-300 p-3 text-center text-green-800 text-xl">{totalGoodFor2025}</td>
                  <td className="border border-gray-300 p-3 text-center text-blue-800">-</td>
                  <td className="border border-gray-300 p-3 text-center text-blue-800">-</td>
                </tr>
                <tr className="bg-purple-50 font-bold">
                  <td className="border border-gray-300 p-3 text-purple-800">FUTURE CONTRACTS TOTAL</td>
                  <td className="border border-gray-300 p-3 text-center text-purple-800 text-xl">{totalFutureContracts}</td>
                  <td className="border border-gray-300 p-3 text-center text-green-800 text-xl">{totalFutureContractsGood}</td>
                  <td className="border border-gray-300 p-3 text-center text-purple-800">-</td>
                  <td className="border border-gray-300 p-3 text-center text-purple-800">-</td>
                </tr>
                <tr className="bg-gray-100 font-bold">
                  <td className="border border-gray-300 p-3 text-gray-800">GRAND TOTAL</td>
                  <td className="border border-gray-300 p-3 text-center text-gray-800 text-xl">{totalPipeline + totalFutureContracts}</td>
                  <td className="border border-gray-300 p-3 text-center text-green-800 text-xl">{totalGoodFor2025 + totalFutureContractsGood}</td>
                  <td className="border border-gray-300 p-3 text-center text-gray-800">-</td>
                  <td className="border border-gray-300 p-3 text-center text-gray-800">-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Decision Delivery Metrics (Days) */}
      <Card>
        <CardHeader>
          <CardTitle>Decision Delivery Metrics (Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 p-2 text-left">Milestone</th>
                  <th className="border border-gray-300 p-2">Mean</th>
                  <th className="border border-gray-300 p-2">50% (Base)</th>
                  <th className="border border-gray-300 p-2">+15% Days</th>
                  <th className="border border-gray-300 p-2">+30% Days</th>
                  <th className="border border-gray-300 p-2">Total Days</th>
                </tr>
              </thead>
              <tbody>
                {milestoneOrder.map((milestone) => (
                  <tr key={milestone}>
                    <td className="border border-gray-300 p-2 font-medium">
                      {milestone.replace(' to Decision Delivery', '')}
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="number"
                        step="0.1"
                        value={deliveryMetrics[milestone]?.mean || 0}
                        onChange={(e) => updateDeliveryMetric(milestone, 'mean', e.target.value)}
                        className="w-full p-1 border rounded text-center"
                        min="0"
                      />
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="number"
                        step="0.1"
                        value={deliveryMetrics[milestone]?.p50 || 0}
                        onChange={(e) => updateDeliveryMetric(milestone, 'p50', e.target.value)}
                        className="w-full p-1 border rounded text-center bg-green-50"
                        min="0"
                      />
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="number"
                        step="0.1"
                        value={deliveryMetrics[milestone]?.p15 || 0}
                        onChange={(e) => updateDeliveryMetric(milestone, 'p15', e.target.value)}
                        className="w-full p-1 border rounded text-center bg-orange-50"
                        min="0"
                      />
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="number"
                        step="0.1"
                        value={deliveryMetrics[milestone]?.p30 || 0}
                        onChange={(e) => updateDeliveryMetric(milestone, 'p30', e.target.value)}
                        className="w-full p-1 border rounded text-center bg-red-50"
                        min="0"
                      />
                    </td>
                    <td className="border border-gray-300 p-2 text-center font-semibold bg-gray-100">
                      {Math.round((deliveryMetrics[milestone]?.p50 || 0) + (deliveryMetrics[milestone]?.p15 || 0) + (deliveryMetrics[milestone]?.p30 || 0))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Details by Milestone & Completion Sequence */}
      <Card>
        <CardHeader>
          <CardTitle>Delivery Details by Milestone & Completion Sequence</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 p-4 bg-blue-50 rounded">
            <h4 className="font-semibold text-blue-800 mb-2">
              Cumulative delivery timeline from {new Date(startDate).toLocaleDateString()}
            </h4>
            <div className="text-sm text-blue-600">
              <p>• <span className="w-3 h-3 inline-block bg-green-500 mr-2"></span>50% complete first at base days</p>
              <p>• <span className="w-3 h-3 inline-block bg-orange-500 mr-2"></span>15% complete next at base + additional days</p>
              <p>• <span className="w-3 h-3 inline-block bg-red-500 mr-2"></span>30% complete last at base + 15% + 30% days</p>
              <p>• <strong>Future Contracts:</strong> Use "Contract Won to Decision Delivery" metrics for all calculations</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 p-3 text-left">Milestone</th>
                  <th className="border border-gray-300 p-3">Completion Sequence</th>
                  <th className="border border-gray-300 p-3">Properties</th>
                  <th className="border border-gray-300 p-3">Good to Go 2025 Properties</th>
                  <th className="border border-gray-300 p-3">Delivery Days</th>
                  <th className="border border-gray-300 p-3">Delivery Month</th>
                  <th className="border border-gray-300 p-3">Delivery Date</th>
                </tr>
              </thead>
              <tbody>
                {[...milestoneOrder.map(m => m.replace(' to Decision Delivery', '')), 'Future Contracts'].map((milestoneShort) => {
                  const group = deliverySchedule.milestoneGroups[milestoneShort];
                  if (!group) return null;
                  return (
                    <React.Fragment key={milestoneShort}>
                      {group.details.map((detail, index) => (
                        <tr key={`${milestoneShort}-${index}`} className="hover:bg-gray-50">
                          <td className="border border-gray-300 p-3 font-medium">
                            {index === 0 ? detail.milestone : ''}
                          </td>
                          <td className="border border-gray-300 p-3 text-center">
                            <span
                              className="px-3 py-1 rounded text-white font-semibold text-sm"
                              style={{ backgroundColor: detail.color }}
                            >
                              {detail.sequence}
                            </span>
                          </td>
                          <td className="border border-gray-300 p-3 text-center font-semibold text-blue-600">
                            {detail.propertyCount}
                          </td>
                          <td className="border border-gray-300 p-3 text-center font-semibold text-green-600">
                            {detail.goodFor2025Count}
                          </td>
                          <td className="border border-gray-300 p-3 text-center">
                            {detail.deliveryDays}
                          </td>
                          <td className="border border-gray-300 p-3 text-center font-semibold">
                            {detail.deliveryMonth}
                          </td>
                          <td className="border border-gray-300 p-3 text-center text-sm">
                            {detail.deliveryDate}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-blue-50">
                        <td className="border border-gray-300 p-2 font-bold text-blue-800">
                          {milestoneShort} Total
                        </td>
                        <td className="border border-gray-300 p-2 text-center text-blue-700 font-semibold">
                          All Phases
                        </td>
                        <td className="border border-gray-300 p-2 text-center font-bold text-blue-800">
                          {group.total}
                        </td>
                        <td className="border border-gray-300 p-2 text-center font-bold text-green-800">
                          {group.goodFor2025Total}
                        </td>
                        <td className="border border-gray-300 p-2 text-center text-blue-700">
                          -
                        </td>
                        <td className="border border-gray-300 p-2 text-center text-blue-700">
                          Various
                        </td>
                        <td className="border border-gray-300 p-2 text-center text-blue-700">
                          -
                        </td>
                      </tr>
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold mb-3">Monthly Delivery Summary</h4>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 p-3 text-center">Month</th>
                    <th className="border border-gray-300 p-3 text-center">Total Properties</th>
                    <th className="border border-gray-300 p-3 text-center">Good to Go 2025</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyCapacityAnalysis.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="border border-gray-300 p-3 text-center font-semibold">
                        {item.month}
                      </td>
                      <td className="border border-gray-300 p-3 text-center font-bold text-green-600">
                        {item.deliveries}
                      </td>
                      <td className="border border-gray-300 p-3 text-center font-bold text-green-600">
                        {item.goodFor2025Deliveries}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h4 className="font-semibold mb-3 mt-6">Final Monthly Totals (Cumulative)</h4>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 p-3 text-center">Month</th>
                    <th className="border border-gray-300 p-3 text-center">Monthly Properties</th>
                    <th className="border border-gray-300 p-3 text-center">Monthly Good to Go 2025</th>
                    <th className="border border-gray-300 p-3 text-center">Cumulative Total</th>
                    <th className="border border-gray-300 p-3 text-center">Cumulative Good to Go 2025</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyCapacityAnalysis.map((item, index) => (
                    <tr key={index} className={`hover:bg-gray-50 ${item.month === 'Dec-25' ? 'bg-yellow-100' : ''}`}>
                      <td className="border border-gray-300 p-3 text-center font-semibold">
                        {item.month}
                        {item.month === 'Dec-25' && <span className="ml-2 text-yellow-600 text-sm">🎯</span>}
                      </td>
                      <td className="border border-gray-300 p-3 text-center font-bold text-green-600">
                        {item.deliveries}
                      </td>
                      <td className="border border-gray-300 p-3 text-center font-bold text-green-600">
                        {item.goodFor2025Deliveries}
                      </td>
                      <td className="border border-gray-300 p-3 text-center font-bold text-blue-600 text-lg">
                        {item.cumulativeTotal}
                      </td>
                      <td className="border border-gray-300 p-3 text-center font-bold text-blue-600 text-lg">
                        {item.cumulativeGoodFor2025Total}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-blue-50 font-bold">
                    <td className="border border-gray-300 p-3 text-center text-blue-800">
                      FINAL TOTAL
                    </td>
                    <td className="border border-gray-300 p-3 text-center text-blue-800">
                      -
                    </td>
                    <td className="border border-gray-300 p-3 text-center text-blue-800">
                      -
                    </td>
                    <td className="border border-gray-300 p-3 text-center text-blue-800 text-xl">
                      {monthlyCapacityAnalysis.length > 0 ? monthlyCapacityAnalysis[monthlyCapacityAnalysis.length - 1].cumulativeTotal : 0}
                    </td>
                    <td className="border border-gray-300 p-3 text-center text-blue-800 text-xl">
                      {monthlyCapacityAnalysis.length > 0 ? monthlyCapacityAnalysis[monthlyCapacityAnalysis.length - 1].cumulativeGoodFor2025Total : 0}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Delivery Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyCapacityAnalysis}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="deliveries" fill="#4CAF50" name="Properties Delivered" />
                <Bar dataKey="goodFor2025Deliveries" fill="#2196F3" name="Good for 2025 Delivered" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Summary Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded text-center">
                <h3 className="font-semibold text-blue-800">Total Pipeline</h3>
                <p className="text-2xl font-bold text-blue-600">{totalPipeline}</p>
                <p className="text-sm text-blue-600">Current Properties</p>
              </div>
              <div className="bg-green-50 p-4 rounded text-center">
                <h3 className="font-semibold text-green-800">Delivery Months</h3>
                <p className="text-2xl font-bold text-green-600">{monthlyCapacityAnalysis.length}</p>
                <p className="text-sm text-green-600">Active Months</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded text-center">
                <h3 className="font-semibold text-yellow-800">Peak Month</h3>
                <p className="text-lg font-bold text-yellow-600">
                  {monthlyCapacityAnalysis.reduce((max, curr) =>
                    curr.deliveries > max.deliveries ? curr : max,
                    { month: 'None', deliveries: 0 }
                  ).month}
                </p>
                <p className="text-sm text-yellow-600">
                  {Math.max(...monthlyCapacityAnalysis.map(m => m.deliveries), 0)} properties
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded text-center">
                <h3 className="font-semibold text-purple-800">Grand Total</h3>
                <p className="text-2xl font-bold text-purple-600">{totalDeliveries}</p>
                <p className="text-sm text-purple-600">All Properties</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded text-center">
                <h3 className="font-semibold text-blue-800">Pipeline Total</h3>
                <p className="text-xl font-bold text-blue-600">{totalPipeline}</p>
                <p className="text-sm text-blue-600">Current Pipeline</p>
              </div>
              <div className="bg-indigo-50 p-4 rounded text-center">
                <h3 className="font-semibold text-indigo-800">Future Contracts</h3>
                <p className="text-xl font-bold text-indigo-600">{totalFutureContracts}</p>
                <p className="text-sm text-indigo-600">Future Pipeline</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AccorInteractiveAnalyzer;