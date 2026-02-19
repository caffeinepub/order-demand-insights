# Specification

## Summary
**Goal:** Fix the Analytics Dashboard Order Type filter so selecting “All Types” (and switching between types) never shows an error and analytics continue to load/update normally.

**Planned changes:**
- Update the Order Type selector to use stable string values in the UI (e.g., “all”, “sales”, “fashion”) and map them correctly to the backend OrderType.
- Ensure selecting “All Types” applies no type filter and does not pass non-string/invalid values into the Select component.
- Fix the analytics orders query invocation so `findByDateRangeAndType(from, to, orderType)` is called with correctly encoded optional parameters and does not error when type is unset.

**User-visible outcome:** Users can select “All Types”, “Services”, or “Fashion Items” on the Analytics Dashboard without any UI error message under the filter, and KPIs/charts refresh correctly for the chosen filter.
