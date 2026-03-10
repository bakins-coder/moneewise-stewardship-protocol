# MoneeWise Stewardship Module

This is the open-source **Digital Public Good** module for MoneeWise. It provides the framework for transparent financial literacy and blockchain stewardship.

## Contents

- **/services**:
  - `WealthProtocolService.ts`: Implements the 5-Jar budget allocation system.
  - `BlockchainService.ts`: Handles "minting" of Soulbound Tokens (SBTs) and transaction verification.
- **/components**:
  - `WealthProtocolJars.tsx`: Visual display of the 5-Jar system.
  - `TokenDisplay.tsx`: Displays shell balances.
  - `TransactionList.tsx`: Shows verified on-chain transactions.
  - `XPDisplay.tsx` & `BadgeDisplay.tsx`: Visualizes progress and achievements.

## Integration

This module is designed to be isolated from the main MoneeWise commercial PWA. It can be shared as a standalone codebase for transparency and accountability purposes, satisfying the requirements of organizations like UNICEF.
