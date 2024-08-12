"use client";
import { Employee, EmployeeInfo, TimeRecord } from "@prisma/client";

import * as React from "react";
import { Loader2, TrendingUp } from "lucide-react";
import { Label, Pie, PieChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ACTIVITY, PROJECT } from "@/validators/option-validator";
import { ACTIVITY_CHART, PROJECT_CHART } from "@/validators/chart-options";
import { useQueries } from "@tanstack/react-query";
import { getRecordsByActivity, getRecordsByProject } from "../actions";

type GroupByProject = {
  project: string;
  _sum: { hours: number };
};

type GroupByActivity = {
  activity: string;
  _sum: { hours: number };
};

const projectChartConfig = {
  hours: {
    label: "Hours",
  },
  ...PROJECT_CHART,
} satisfies ChartConfig;

const activityChartConfig = {
  hours: {
    label: "Hours",
  },
  ...ACTIVITY_CHART,
} satisfies ChartConfig;

const Dashboard = () => {
  // get the total hours worked by project

  const results = useQueries({
    queries: [
      {
        queryKey: ["recordsByProject"],
        queryFn: async () => getRecordsByProject() as Promise<GroupByProject[]>,
      },
      {
        queryKey: ["recordsByActivity"],
        queryFn: async () =>
          getRecordsByActivity() as Promise<GroupByActivity[]>,
      },
    ],
  });
  const projectGroups = results[0].data as GroupByProject[];
  const activityGroups = results[1].data as GroupByActivity[];
  const loading = results.some((result) => result.isLoading);
  const error = results.some((result) => result.isError);
  // const chartProjects = [
  //   ...PROJECT.options.map((project) => {
  //     return {
  //       project: project.label,
  //       hours:
  //         (projectGroups &&
  //           projectGroups.find((record) => record.project === project.value)
  //             ?._sum.hours) ||
  //         0,
  //       fill: `var(--color-${project.value})`,
  //     };
  //   }),
  // ];
  const chartProjects = React.useMemo(() => {
    return PROJECT.options.map((project) => {
      return {
        project: project.label,
        hours:
          (projectGroups &&
            projectGroups.find((record) => record.project === project.value)
              ?._sum.hours) ||
          0,
        fill: `var(--color-${project.value})`,
      };
    });
  }, [projectGroups]);

  const projectHours = React.useMemo(() => {
    return chartProjects.reduce((acc, curr) => acc + curr.hours, 0);
  }, [chartProjects]);

  // const chartActivity = [
  //   ...ACTIVITY.options.map((activity) => {
  //     return {
  //       activity: activity.label,
  //       hours:
  //         (activityGroups &&
  //           activityGroups.find((record) => record.activity === activity.value)
  //             ?._sum.hours) ||
  //         0,
  //       fill: `var(--color-${activity.value})`,
  //     };
  //   }),
  // ];
  const chartActivity = React.useMemo(() => {
    return ACTIVITY.options.map((activity) => {
      return {
        activity: activity.label,
        hours:
          (activityGroups &&
            activityGroups.find((record) => record.activity === activity.value)
              ?._sum.hours) ||
          0,
        fill: `var(--color-${activity.value})`,
      };
    });
  }, [activityGroups]);
  const activityHours = React.useMemo(() => {
    return chartActivity.reduce((acc, curr) => acc + curr.hours, 0);
  }, [chartActivity]);

  if (loading) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Employees Data</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">Error Loading Data</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-24">
      <Card className="flex flex-col">
        <CardHeader className="items-center pb-0">
          <CardTitle>Worked Hours By Project</CardTitle>
          <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0">
          <ChartContainer
            config={projectChartConfig}
            className="mx-auto aspect-square max-h-[250px]"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartProjects}
                dataKey="hours"
                nameKey="project"
                innerRadius={60}
                strokeWidth={5}
              >
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-foreground text-3xl font-bold"
                          >
                            {projectHours.toFixed(2)}
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 24}
                            className="fill-muted-foreground"
                          >
                            Hours
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>
        </CardContent>
        <CardFooter className="flex-col gap-2 text-sm">
          <div className="flex items-center gap-2 font-medium leading-none">
            Here could be a KPI to track the percent from last month{" "}
            <TrendingUp className="h-4 w-4" />
          </div>
          <div className="leading-none text-muted-foreground">
            Total Worked Hours Last Month
          </div>
        </CardFooter>

        {/*<CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 font-medium leading-none">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Showing total visitors for the last 6 months
        </div>
      </CardFooter>*/}
      </Card>
      <Card className="flex flex-col">
        <CardHeader className="items-center pb-0">
          <CardTitle>Worked Hours By Activity</CardTitle>
          <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0">
          <ChartContainer
            config={activityChartConfig}
            className="mx-auto aspect-square max-h-[250px]"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartActivity}
                dataKey="hours"
                nameKey="activity"
                innerRadius={60}
                strokeWidth={5}
              >
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-foreground text-3xl font-bold"
                          >
                            {activityHours.toFixed(2)}
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 24}
                            className="fill-muted-foreground"
                          >
                            Hours
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>
        </CardContent>
        <CardFooter className="flex-col gap-2 text-sm">
          <div className="flex items-center gap-2 font-medium leading-none">
            Here could be a KPI to track the percent from last month{" "}
            <TrendingUp className="h-4 w-4" />
          </div>
          <div className="leading-none text-muted-foreground">
            Total Worked Hours Last Month
          </div>
        </CardFooter>

        {/*<CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 font-medium leading-none">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Showing total visitors for the last 6 months
        </div>
      </CardFooter>*/}
      </Card>
    </div>
  );
};

export default Dashboard;
