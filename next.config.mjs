import nextra from "nextra";

const withNextra = nextra({
  theme: "nextra-theme-docs",
  themeConfig: "./theme.config.jsx"
});

const legacyOkrRoutes = [
  ["00_First_7_Days", "00-first-7-days"],
  ["01_Master_North_Star", "01-master-north-star"],
  ["02_90_Day_Execution_Plan", "02-90-day-execution-plan"],
  ["03_Weekly_Execution_System", "03-weekly-execution-system"],
  ["04_Daily_Action_System", "04-daily-action-system"],
  ["05_Phase_By_Phase_Playbook", "05-phase-by-phase-playbook"],
  ["06_Business_Opportunity_Analysis", "06-business-opportunity-analysis"],
  ["07_Focus_Filter", "07-focus-filter"],
  ["08_Sales_Customer_Interview_Playbook", "08-sales-customer-interview-playbook"],
  ["09_Content_Traction_System", "09-content-traction-system"],
  ["10_Service_To_SaaS_Transition", "10-service-to-saas-transition"],
  ["11_Execution_Dashboard", "11-execution-dashboard"],
  ["12_Source_Insights_From_Riley_Sessions", "12-source-insights-from-riley-sessions"]
];

export default withNextra({
  reactStrictMode: true,
  async redirects() {
    return legacyOkrRoutes.flatMap(([legacy, current]) => [
      {
        source: `/okr/${legacy}`,
        destination: `/okr/${current}`,
        permanent: true
      },
      {
        source: `/okr/${legacy}.md`,
        destination: `/okr/${current}`,
        permanent: true
      }
    ]);
  }
});
