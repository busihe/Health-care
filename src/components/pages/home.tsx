// pages/Dashboard.tsx
import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar,
  PieChart, Pie, Cell, Legend // Added PieChart, Pie, Cell, Legend
} from 'recharts';

// --- Icons (Placeholder - replace with actual icon library like Font Awesome) ---
// Simple placeholder icons for demonstration
const IconHospital: React.FC = () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16M4 12h16m-7 4v3m0-3V8m0 0V4m0 4h3m-3 0H8m7 8v3m0-3V8m0 0V4m0 4h3m-3 0H8"></path></svg>;
const IconUserMd: React.FC = () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354c1.192-1.192 3.242-1.258 4.414 0l.001.001C17.29 4.962 17.5 6 17.5 7.5s-.701 2.37-1.787 3.456C14.787 11.962 12 14.5 12 14.5s-2.787-2.538-3.713-3.456C7.201 9.87 6.5 8.75 6.5 7.5S6.71 4.962 7.586 4.354l.001-.001C8.758 3.181 10.808 3.115 12 4.354zM12 15a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>;
const IconStethoscope: React.FC = () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l-2-2m2 15h5v-5a2 2 0 00-2-2H9v-3m0 0V4m0 4h10m1 0v7a2 2 0 01-2 2h-5m-1-9L7 8"></path></svg>;
const IconArrowUp: React.FC = () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7l4-4m0 0l4 4m-4-4v18"></path></svg>;

// --- 1. DashboardCard Component ---
interface DashboardCardProps {
  title: string;
  value: string;
  change?: string;
  period?: string;
  icon?: React.ReactNode;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, change, period, icon }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4">
      <div className="text-blue-500 text-3xl">
        {icon}
      </div>
      <div>
        <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
        <p className="text-2xl font-semibold text-gray-800">{value}</p>
        {change && (
          <p className={`text-sm ${change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
            {change} {period && <span className="text-gray-400">{period}</span>}
          </p>
        )}
      </div>
    </div>
  );
};

// --- 2. ChartCard Component ---
interface ChartCardProps {
  title: string;
  children: React.ReactNode; // For embedding chart components
}

const ChartCard: React.FC<ChartCardProps> = ({ title, children }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full">
      <h3 className="text-gray-700 text-lg font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
};

// --- 3. SpecializationDistribution Component ---
interface SpecializationData {
  name: string;
  percentage: number;
  color: string;
}

const specializationData: SpecializationData[] = [
  { name: 'Cardiology', percentage: 35, color: 'bg-blue-500' },
  { name: 'Neurology', percentage: 25, color: 'bg-green-500' },
  { name: 'Orthopedics', percentage: 20, color: 'bg-yellow-500' },
  { name: 'Pediatrics', percentage: 20, color: 'bg-red-500' },
];

const SpecializationDistribution: React.FC = () => {
  return (
    <div className="space-y-3">
      {specializationData.map((spec) => (
        <div key={spec.name} className="flex items-center">
          <div className={`w-3 h-3 rounded-full mr-3 ${spec.color}`}></div>
          <span className="text-gray-700 text-sm">{spec.name}: {spec.percentage}%</span>
        </div>
      ))}
    </div>
  );
};

// --- Chart Data ---
const consultationData = [
  { name: 'Jan', value: 350 },
  { name: 'Feb', value: 500 },
  { name: 'Mar', value: 750 },
  { name: 'Apr', value: 700 },
  { name: 'May', value: 1050 },
  { name: 'Jun', value: 1400 },
];

const facilityPerformanceData = [
  { name: 'City General', score: 65 },
  { name: "St. Mary's", score: 80 },
  { name: 'Metro Health', score: 95 },
  { name: 'Regional Med', score: 70 },
];

// Data for the new Communication Methods Used chart
const communicationMethodsData = [
  { name: 'Video Calls', value: 35, color: '#10B981' }, // emerald-500
  { name: 'Audio Calls', value: 25, color: '#3B82F6' }, // blue-500
  { name: 'Chat Messages', value: 40, color: '#8B5CF6' }, // violet-500
];

// Custom legend renderer for the Pie Chart
const renderColorfulLegendText = (value: string, entry: any) => {
  const { color } = entry;
  return <span style={{ color }}>{value}</span>;
};

// --- 4. Main Dashboard Component ---
const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Hospital Dashboard</h1>

      {/* Top Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <DashboardCard
          title="Total Hospitals"
          value="24"
          change="+2"
          period="this month"
          icon={<IconHospital />}
        />
        <DashboardCard
          title="Active Doctors"
          value="156"
          change="+12"
          period="this week"
          icon={<IconUserMd />}
        />
        <DashboardCard
          title="Consultations"
          value="1,248"
          change="+89"
          period="this week"
          icon={<IconStethoscope />}
        />
        <DashboardCard
          title="System Uptime"
          value="99.8%"
          period="Last 30 days"
          icon={<IconArrowUp />}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <ChartCard title="Consultation Trends">
            <div className="h-64"> {/* Define height for ResponsiveContainer to work */}
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={consultationData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} domain={[0, 1400]} ticks={[0, 350, 700, 1050, 1400]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
              <p className="text-center text-gray-500 text-sm mt-2">Monthly consultation volume</p>
            </div>
          </ChartCard>
        </div>
        <ChartCard title="Facility Performance">
          <div className="h-64"> {/* Define height for ResponsiveContainer to work */}
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={facilityPerformanceData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="#3B82F6" barSize={30} radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-center text-gray-500 text-sm mt-2">Performance scores by facility</p>
          </div>
        </ChartCard>
      </div>

      {/* Bottom Section: Doctor Specialization and Communication Methods */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"> {/* Changed to lg:grid-cols-3 */}
        <div className="lg:col-span-1"> {/* First card takes 1/3 width */}
          <ChartCard title="Doctor Specialization Distribution">
            <SpecializationDistribution />
          </ChartCard>
        </div>
        <div className="lg:col-span-1"> {/* New card takes 1/3 width, same size */}
          <ChartCard title="Communication Methods Used">
            <div className="h-64 flex flex-col items-center justify-center"> {/* Adjust height for content */}
              <ResponsiveContainer width="100%" height={200}> {/* Reduced height to fit text below */}
                <PieChart>
                  <Pie
                    data={communicationMethodsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60} // Donut hole
                    outerRadius={80} // Outer edge
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                    label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {communicationMethodsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend
                    layout="horizontal"
                    verticalAlign="bottom"
                    align="center"
                    wrapperStyle={{ paddingTop: '20px' }} // Add space above legend
                    formatter={renderColorfulLegendText} // Custom text color
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Manual display of percentages below the chart, matching your image */}
              <div className="flex justify-around w-full mt-4 text-center text-gray-700">
                {communicationMethodsData.map((entry, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <span style={{ color: entry.color }} className="font-medium">{entry.name}</span>
                    <span className="text-lg font-bold">{entry.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </ChartCard>
        </div>
        {/* You could add more cards or charts here in the remaining 1/3 column */}
      </div>
    </div>
  );
};

export default Dashboard;