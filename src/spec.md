# Specification

## Summary
**Goal:** Fix authentication error preventing users from accessing the Analytics Dashboard on production.

**Planned changes:**
- Resolve "Unauthorized: Only users can query orders" error on Analytics Dashboard
- Ensure Internet Identity authentication state persists correctly after page refresh
- Add clear error handling with user guidance when authentication is required

**User-visible outcome:** Users can successfully access and view the Analytics Dashboard without authorization errors, with clear feedback if login is required.
