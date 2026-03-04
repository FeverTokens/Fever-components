"use client";

import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card } from './Card';
import { cn } from '../utils';

export interface LineChartProps {
  title?: string;
  data: Record<string, unknown>[];
  xKey: string;
  yKey: string;
  lineColor?: string;
  className?: string;
}

export function LineChart({ title, data, xKey, yKey, lineColor, className }: LineChartProps) {
  return (
    <Card className={cn("p-0", className)}>
      {title && (
        <div className="px-6 pt-5 pb-2">
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        </div>
      )}
      <div className="px-4 pb-4" style={{ height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.2)" />
            <XAxis
              dataKey={xKey}
              tick={{ fontSize: 12, fill: "#64748b" }}
              axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#64748b" }}
              axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255,255,255,0.8)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: "12px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              }}
            />
            <Line
              type="monotone"
              dataKey={yKey}
              stroke={lineColor ?? "#14b8a6"}
              strokeWidth={2}
              dot={{ fill: lineColor ?? "#14b8a6", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: lineColor ?? "#0d9488" }}
            />
          </RechartsLineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
