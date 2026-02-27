import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const PerformanceRadarChart = ({ data }) => {
  // data example:
  // [
  //   { subject: 'Technical', A: 8, fullMark: 10 },
  //   { subject: 'Communication', A: 7, fullMark: 10 },
  //   { subject: 'Confidence', A: 6, fullMark: 10 },
  //   { subject: 'Clarity', A: 9, fullMark: 10 },
  //   { subject: 'Depth', A: 5, fullMark: 10 },
  // ]

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis angle={30} domain={[0, 10]} />
          <Radar
            name="Performance"
            dataKey="A"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceRadarChart;
