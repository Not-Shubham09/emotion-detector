import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { getHistory } from "../api/emotionApi";

export default function MoodHistory() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getHistory().then(({ data }) => {
      // Aggregate count per emotion
      const counts = data.reduce((acc, { emotion }) => {
        acc[emotion] = (acc[emotion] || 0) + 1;
        return acc;
      }, {});
      setData(Object.entries(counts).map(([emotion, count]) => ({ emotion, count })));
    });
  }, []);

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data}>
        <XAxis dataKey="emotion" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}