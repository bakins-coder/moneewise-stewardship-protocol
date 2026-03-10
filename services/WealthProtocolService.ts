/**
 * MoneeWise Wealth Protocol Service
 * Implements the 5-Jar budget allocation system:
 * 1. Needs (40%) - Daily essentials
 * 2. Wants (25%) - Personal enjoyment
 * 3. Savings (20%) - Long-term goals
 * 4. Investments (10%) - Future growth
 * 5. Tax/CSR (5%) - Community contribution / Giving
 */

export interface Allocation {
  needs: number;
  wants: number;
  savings: number;
  investments: number;
  taxCsr: number;
}

export const WealthProtocolService = {
  /**
   * Calculates the allocation for a given amount (in cents/smallest currency unit)
   */
  calculateAllocation(amount: number): Allocation {
    const needs = Math.floor(amount * 0.40);
    const wants = Math.floor(amount * 0.25);
    const savings = Math.floor(amount * 0.20);
    const investments = Math.floor(amount * 0.10);
    const taxCsr = amount - (needs + wants + savings + investments); // Ensure no rounding loss

    return {
      needs,
      wants,
      savings,
      investments,
      taxCsr
    };
  },

  /**
   * Returns metadata for the 5-jar system
   */
  getJarMetadata() {
    return {
      needs: { label: "Needs", icon: "🏠", color: "blue", percentage: 40, description: "Daily essentials and necessary things." },
      wants: { label: "Wants", icon: "🎁", color: "pink", percentage: 25, description: "Things you enjoy but don't strictly need." },
      savings: { label: "Savings", icon: "💰", color: "green", percentage: 20, description: "Saving for your big goals!" },
      investments: { label: "Investments", icon: "📈", color: "purple", percentage: 10, description: "Growing your wealth for the future." },
      taxCsr: { label: "Tax/CSR", icon: "🌍", color: "amber", percentage: 5, description: "Giving back to the community and contributing." }
    };
  }
};
