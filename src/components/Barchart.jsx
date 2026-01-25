import { Bar, BarChart, Tooltip } from "recharts";

export default function Barchart(props) {

  return (
    <div>
      <h1 className="text-xl font-bold">{props.title}</h1>
      <BarChart
        style={{
          width: "100%",
          maxWidth: "700px",
          maxHeight: "70vh",
          aspectRatio: 1.618,
        }}
        responsive
        data={props.chartData}
      >
        <Tooltip
          contentStyle={{ backgroundColor: "#2a3447", border: "1px solid black" }}
          labelStyle={{ display: "none" }}
          cursor={{fill:'none'}}
        />
        <Bar dataKey={props.dataKey} fill={props.color} />
      </BarChart>
    </div>
  );
}
