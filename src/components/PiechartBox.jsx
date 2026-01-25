import { Pie, PieChart, Tooltip } from "recharts";

export default function PiechartBox() {
  const data = [
    { name: "Group A", value: 400, fill: "#0088FE" },
    { name: "Group B", value: 300, fill: "#00C49F" },
    { name: "Group C", value: 300, fill: "#FFBB28" },
    { name: "Group D", value: 200, fill: "#FF8042" },
  ];

  return (
    <div className=" piechartContainer flex flex-col justify-between h-full">
      <h1 className="text-2xl font-bold">Leads by source</h1>
      <div className="chartContainer">
        <PieChart
          style={{
            width: "100%",
            maxWidth: "500px",
            maxHeight: "80vh",
            aspectRatio: 1,
          }}
          responsive
        >
          <Pie
            data={data}
            innerRadius="80%"
            outerRadius="100%"
            // Corner radius is the rounded edge of each pie slice
            cornerRadius="0"
            fill="#8884d8"
            // padding angle is the gap between each pie slice
            paddingAngle={5}
            dataKey="value"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid black",
            }}
            labelStyle={{ display: "none" }}
            cursor={{ fill: "none" }}
          />
        </PieChart>
      </div>
      <div className="details flex items-center justify-between w-full">
        {data.map((option) => {
          return (
            <div className=" flex flex-col items-center justify-between">
              <div className="device flex items-center">
                <span
                  className="inline-block circle w-3 h-3 rounded-full"
                  style={{ background: option.fill }}
                ></span>
                <div className="text-[10px]">{option.name}</div>
              </div>
              <span className="text-[10px]">{option.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
