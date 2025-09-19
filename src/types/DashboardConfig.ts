// types/DashboardConfig.ts

export interface DashboardConfig {
  overview?: {
    show: boolean;
    sections?: {
      netWorthCard?: boolean;
      topHeader?: boolean;
    };
  };
}
