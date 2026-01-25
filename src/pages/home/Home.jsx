import { PieChart } from "recharts";
import {
  barChartBoxRevenue,
  barChartBoxVisit,
  chartBoxConversion,
  chartBoxProduct,
  chartBoxRevenue,
  chartBoxUser,
} from "../../../data";
import Barchart from "../../components/Barchart";
import Charts from "../../components/Charts";
import Topbar from "../../components/Topbar";
import PiechartBox from "../../components/PiechartBox";
import AreachartContainer from "../../components/AreachartContainer";

export default function Home() {
  return (
    <div className="grid grid-cols-4 gap-2 auto-rows-[minmax(180px,auto)]">
      <div className="box1 border p-5 row-span-3">
        <Topbar />
      </div>
      <div className="box2 border p-5">
        <Charts {...chartBoxUser} />
      </div>
      <div className="box3 border p-5">
        <Charts {...chartBoxProduct} />
      </div>
      <div className="box4 border p-5 row-span-3">
        <PiechartBox />
      </div>
      <div className="box5 border p-5">
        <Charts {...chartBoxConversion} />
      </div>
      <div className="box6 border p-5">
        <Charts {...chartBoxRevenue} />
      </div>
      <div className="box7 border p-5 col-span-2 row-span-2">
        <AreachartContainer {...AreachartContainer}/>
      </div>
      <div className="box8 border p-5">
        <Barchart {...barChartBoxVisit} />
      </div>
      <div className="box9 border p-5">
        <Barchart {...barChartBoxRevenue} />
      </div>
    </div>
  );
}
