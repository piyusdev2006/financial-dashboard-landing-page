"use client";

import { DashboardLayout } from "../components/layout/DashboardLayout";
import { AssistantCard } from "../components/cards/AssistantCard";
import { DateCard } from "../components/cards/DateCard";
import { CreditCard } from "../components/cards/CreditCard";
import { StatCard } from "../components/cards/StatCard";
import { GrowthChart } from "../components/charts/GrowthChart";
import { ActivityHeatmap } from "../components/charts/ActivityHeatmap";
import { AnnualProfitsChart } from "../components/charts/AnnualProfitsChart";
import { ActivityManager } from "../components/cards/ActivityManager";
import { BusinessPlans } from "../components/cards/BusinessPlans";
import { WalletVerification } from "../components/cards/WalletVerification";
import { MainStocksChart } from "../components/charts/MainStocksChart";
import { FeedbackCard } from "../components/cards/FeedbackCard";

export default function Home() {
  return (
    <DashboardLayout>
      <div className="dashboard-canvas bento-grid grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 auto-rows-[minmax(140px,auto)] pb-10">

        {/* Bento Row 1: Assistant | Date | Credit | Income */}
        <div className="md:col-span-3 row-span-2 min-h-[200px]">
          <AssistantCard />
        </div>
        <div className="md:col-span-3 row-span-1">
          <DateCard />
        </div>
        <div className="md:col-span-3 row-span-2 min-h-[200px]">
          <CreditCard />
        </div>
        <div className="md:col-span-3 row-span-1">
          <StatCard
            label="Total Income"
            value="$52,300"
            trend={{ value: "1.2%", isPositive: true }}
            period="This Week"
            className="border-l-4 border-l-accent"
          />
        </div>

        {/* Bento Row 2: Paid | Growth */}
        <div className="md:col-span-3 row-span-1">
          <StatCard
            label="Total Paid"
            value="$18,400"
            trend={{ value: "0.8%", isPositive: false }}
            period="This Week"
          />
        </div>
        <div className="md:col-span-3 row-span-1">
          <GrowthChart />
        </div>

        {/* Bento Row 3: Activity Manager | Main Stocks | Business Plans */}
        <div className="md:col-span-5 row-span-2 min-h-[220px]">
          <ActivityManager />
        </div>
        <div className="md:col-span-4 row-span-2 min-h-[220px]">
          <MainStocksChart />
        </div>
        <div className="md:col-span-3 row-span-2 min-h-[220px]">
          <BusinessPlans />
        </div>

        {/* Bento Row 4: Activity | Annual Profit | Wallet | Feedback */}
        <div className="md:col-span-3 row-span-1">
          <ActivityHeatmap />
        </div>
        <div className="md:col-span-3 row-span-1">
          <AnnualProfitsChart />
        </div>
        <div className="md:col-span-3 row-span-1">
          <WalletVerification />
        </div>
        <div className="md:col-span-3 row-span-1">
          <FeedbackCard />
        </div>
      </div>
    </DashboardLayout>
  );
}
