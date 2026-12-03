import React from "react";
import PortfolioDetailLayout from "@/components/portfolio/PortfolioDetailLayout";
import AgentConciergeDetail from "@/components/agentConcierge";

export default function PortfolioAgentConciergePage() {
  return (
    <PortfolioDetailLayout
      title="agent-concierge — Personal AI Assistant Daemon"
      description="Security-first personal AI assistant daemon bridging Slack Socket Mode, Ubuntu server, Obsidian Vault, Google Workspace, and Delve."
    >
      <AgentConciergeDetail />
    </PortfolioDetailLayout>
  );
}
