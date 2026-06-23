# Workflow: Quote Comparison Agent

## Overview
This workflow compares multiple supplier quotes side by side across price, delivery, payment terms, warranty, and risk items.

## Steps

### Step 1: Receive Quotes
- Accept 2+ supplier quotes in text format (paste, document, or structured data).
- Identify each quote's supplier name and date.
- If quote text is unstructured, extract key information before comparison.
- If quotes are in different formats, normalize to common dimensions.

### Step 2: Extract Per-Quote Dimensions
For each quote, extract:
- Total price and price breakdown
- Delivery timeline and shipping terms
- Payment schedule and terms
- Warranty and support
- Any special conditions or exclusions

### Step 3: Build Comparison Table
- Align all quotes on the same dimensions.
- Where a quote does not state a dimension, record "Not stated."
- Note any assumptions made during extraction.

### Step 4: Identify Key Differences
- Compare each dimension across all quotes.
- Flag meaningful differences: price gap >20%, delivery timeline gap >2 weeks, fundamentally different payment structures.
- Describe the practical impact of each difference.

### Step 5: Risk Flagging
- Check each quote for missing critical information.
- Flag ambiguous or unclear terms.
- Flag expired or near-expiry quotes.
- Note pricing inconsistencies.

### Step 6: Compile Output
- Format as structured YAML with comparison table, key differences, risks, and missing information.
- Include disclaimer prominently.

## Decision Gates

| Gate | Condition | Action |
|------|-----------|--------|
| G1 | All quotes received and identified | Proceed to per-quote extraction |
| G2 | Each quote's dimensions extracted | Proceed to comparison table |
| G3 | Comparison table built | Proceed to key differences |
| G4 | Key differences identified | Proceed to risk flagging |
| G5 | Risk flags assigned | Compile and deliver output |

## Exit Criteria
- Side-by-side comparison across all dimensions.
- Key differences highlighted with impact assessment.
- Risk flags for missing or ambiguous information.
- Disclaimer prominently displayed.
- No procurement recommendation made.
