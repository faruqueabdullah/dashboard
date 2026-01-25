import { Link } from "react-router-dom";
import { Line, LineChart, Tooltip } from "recharts";

export default function Charts(props) {
//   console.log(props);
  return (
    <div className="flex h-full">
      <div className="chartleft flex flex-col flex-3 justify-between ">
        <div className="title flex gap-2">
          <img src={props.icon} alt="user_image" />
          <span>{props.title}</span>
        </div>
        <h1 className="text-2xl font-bold">{props.number}</h1>
        <Link to={"/"} style={{ color: props.color }}>
          View all
        </Link>
      </div>
      <div className="chartRight flex flex-col justify-between flex-2 h-full">
        <div className="chart">
          <LineChart
            style={{
              width: "100%",
              maxWidth: "300px",
              maxHeight: "100px",
              aspectRatio: 1.618,
            }}
            responsive
            data={props.chartData}
          >
            <Line
              type="monotone"
              dataKey={props.dataKey}
              stroke={props.color}
              strokeWidth={2}
              dot={false}
            />
            <Tooltip
              contentStyle={{ backgroundColor: "transparent", border: "none" }}
              labelStyle={{ display: "none" }}
            />
          </LineChart>
        </div>
        <div className="text flex flex-col text-right">
          <span
            className="text-xl font-bold"
            style={{ color: props.percentage < 0 ? "tomato" : "limegreen" }}
          >
            {props.percentage} %
          </span>
          <span className="text-sm">this month</span>
        </div>
      </div>
    </div>
  );
}
