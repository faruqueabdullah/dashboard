import { Area, AreaChart, Tooltip, XAxis, YAxis } from "recharts";

export default function AreachartContainer() {

    const data = [
  {
    name: 'SUN',
    books: 4000,
    clothes: 2400,
    electronics: 2400,
  },
  {
    name: 'MON',
    books: 3000,
    clothes: 1398,
    electronics: 2210,
  },
  {
    name: 'TUE',
    books: 2000,
    clothes: 9800,
    electronics: 2290,
  },
  {
    name: 'WED',
    books: 2780,
    clothes: 3908,
    electronics: 2000,
  },
  {
    name: 'THU',
    books: 1890,
    clothes: 4800,
    electronics: 2181,
  },
  {
    name: 'FRI',
    books: 2390,
    clothes: 3800,
    electronics: 2500,
  },
  {
    name: 'SAT',
    books: 3490,
    clothes: 4300,
    electronics: 2100,
  },
];
  return (
    <div className="areaChart flex flex-col justify-between h-full w-full">
      <h1 className="text-2xl font-bold">Revenue Analytic </h1>
      <div className="chart w-full">
        <AreaChart
          style={{
            width: "100%",
            maxWidth: "700px",
            maxHeight: "70vh",
            aspectRatio: 1.618,
          }}
          responsive
          data={data}
          margin={{
            top: 20,
            right: 0,
            left: 0,
            bottom: 0,
          }}
        >
          <XAxis dataKey="name" />
          <YAxis width="auto" />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="books"
            stackId="1"
            stroke="#8884d8"
            fill="#8884d8"
          />
          <Area
            type="monotone"
            dataKey="clothes"
            stackId="1"
            stroke="#82ca9d"
            fill="#82ca9d"
          />
          <Area
            type="monotone"
            dataKey="electronics"
            stackId="1"
            stroke="#ffc658"
            fill="#ffc658"
          />
        </AreaChart>
      </div>
    </div>
  );
}
