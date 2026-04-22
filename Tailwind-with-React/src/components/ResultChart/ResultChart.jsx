import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const resultData = [
  {
    "id": 1,
    "name": "Ayaan",
    "physics": 85,
    "chemistry": 78,
    "math": 92
  },
  {
    "id": 2,
    "name": "Nadia",
    "physics": 88,
    "chemistry": 82,
    "math": 90
  },
  {
    "id": 3,
    "name": "Rahim",
    "physics": 75,
    "chemistry": 80,
    "math": 70
  },
  {
    "id": 4,
    "name": "Sara",
    "physics": 95,
    "chemistry": 91,
    "math": 98
  },
  {
    "id": 5,
    "name": "Tanvir",
    "physics": 68,
    "chemistry": 72,
    "math": 65
  },
  {
    "id": 6,
    "name": "Mim",
    "physics": 89,
    "chemistry": 85,
    "math": 87
  },
  {
    "id": 7,
    "name": "Hasan",
    "physics": 77,
    "chemistry": 74,
    "math": 79
  },
  {
    "id": 8,
    "name": "Jannat",
    "physics": 92,
    "chemistry": 88,
    "math": 94
  },
  {
    "id": 9,
    "name": "Sakib",
    "physics": 70,
    "chemistry": 69,
    "math": 73
  },
  {
    "id": 10,
    "name": "Tania",
    "physics": 84,
    "chemistry": 79,
    "math": 86
  }
]

const ResultChart = () => {
    return (
        <div>
            <LineChart width={800} height={500} data={resultData}>
                <XAxis dataKey='name'></XAxis>
                <YAxis></YAxis>
                <Line dataKey="physics"></Line>
                <Line dataKey="chemistry" stroke='yellow'></Line>
                <Line dataKey="math" stroke='red'></Line>
            </LineChart>
        </div>
    );
};

export default ResultChart;