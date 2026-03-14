import React, { useEffect, useState } from "react";
import useProductions from "../../lib/useProductions";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const TotalOrders = () => {
  const { orders} = useProductions();
  const [center, setCenter] = useState({ cx: 0, cy: 0 });

  // console.log(orders);

  const RADIAN = Math.PI / 180;
  const iR = 50;
  const oR = 100;
  const value = 50;

  // colors in chart
  const COLORS = ["#A594F9", "#387478", "#629584", "#CB6040"];

  //use for responsive chart
  useEffect(() => {
    const handleResize = () => {
      const chartWidth = document.querySelector(".chart").offsetWidth;
      const chartHeight = document.querySelector(".chart").offsetHeight;
      setCenter({
        cx: chartWidth / 2,
        cy: chartHeight / 2,
      });
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  //function for needle

  return null;
};

export default TotalOrders;
