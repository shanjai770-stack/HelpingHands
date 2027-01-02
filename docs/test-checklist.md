
# HelpingHands – Final Test Checklist

**Project:** Volunteer Drive Sign-up Portal  
**Testing Date:** 01 January 2027

## 1. Responsive Testing

### Mobile – 375px
- [x] Website fits mobile screen.
- [x] Navigation displays correctly.
- [x] Drive cards fit properly.
- [x] Forms and buttons are visible.
- [x] No unwanted horizontal scrolling.

### Tablet – 768px
- [x] Navigation is aligned.
- [x] Drive cards display correctly.
- [x] Filters are properly aligned.
- [x] Forms fit the screen.
- [x] No overlapping elements.

### Desktop – 1440px
- [x] Header and navigation are aligned.
- [x] Drive cards display neatly.
- [x] Content is properly spaced.
- [x] Forms and tables are readable.
- [x] No unwanted horizontal scrolling.

## 2. F1 – Drive Catalog

- [x] At least 15 drives are displayed.
- [x] Drives cover different causes.
- [x] Drive titles are displayed.
- [x] Drive dates are displayed.
- [x] Drive locations are displayed.
- [x] Available seats are displayed.
- [x] Full drives show Full status.
- [x] Page refresh loads drives again.
- [x] Past-drive visibility checked where test data permits.

## 3. F2 – Drive Filters and Sorting

- [x] Cause filter works correctly.
- [x] Location filter works correctly.
- [x] Skills filter works correctly.
- [x] From date filter works correctly.
- [x] To date filter works correctly.
- [x] Invalid date range is handled.
- [x] Drives are sorted by upcoming date.
- [x] Clear filters restores eligible drives.
- [x] No-results message is displayed.
- [x] Clear Filters option works.

## 4. F3 – Drive Details and Shift Selection

- [x] Drive details open correctly.
- [x] Drive image is displayed.
- [x] Drive description is displayed.
- [x] Required skills are displayed.
- [x] What to bring information is displayed.
- [x] Shift information is displayed.
- [x] Full shifts cannot be selected.
- [x] Selected shift appears in signup summary.

## 5. F4 – Volunteer Registration

- [x] Name validation works.
- [x] Email validation works.
- [x] Phone validation works.
- [x] Date of birth validation works.
- [x] Minimum age requirement works.
- [x] Emergency phone validation works.
- [x] Skills can be selected.
- [x] T-shirt size can be selected.
- [x] Full shift registration is prevented.
- [x] Duplicate registration is prevented.
- [x] Overlapping shift registration is prevented.
- [x] Successful registration displays signup ID.
- [x] Failed submission preserves entered data.
- [x] Submit button becomes enabled after failure.
- [x] Available seat count updates after registration.

## 6. F5 – My Sign-ups and Service Hours

- [x] Registration lookup works.
- [x] Existing registrations display correctly.
- [x] Invalid email is handled.
- [x] No registrations message is displayed.
- [x] Eligible registration can be withdrawn.
- [x] Withdrawal within 24 hours is prevented.
- [x] Available seat count updates after withdrawal.
- [x] Service hours can be logged for completed shifts.
- [x] Hours are accepted in 0.5 increments.
- [x] Logged hours do not exceed shift duration.
- [x] Total service hours are calculated correctly.
- [x] Certificate displays volunteer name.
- [x] Certificate displays completed drives.
- [x] Certificate displays total hours.
- [x] Certificate can be printed.

## 7. F6 – Theme and Notifications

- [x] Light theme displays correctly.
- [x] Dark theme displays correctly.
- [x] Theme toggle works.
- [x] Success notification appears.
- [x] Error notification appears.
- [x] Notifications disappear after approximately 4 seconds.

## 8. F7 – Error Handling

- [x] Simulated API error works.
- [x] Friendly error message is displayed.
- [x] Errors are logged in browser console.
- [x] Buttons become enabled after errors.
- [x] Retry option works where provided.
- [x] Missing drive image shows a fallback.
- [x] No unexpected console errors.

## 9. Accessibility Testing

- [x] Form fields have labels.
- [x] Images have appropriate alt text.
- [x] Keyboard navigation works.
- [x] Keyboard focus is visible.
- [x] Buttons have understandable labels.
- [x] Heading structure is logical.
- [x] Text is readable.

## 10. Final Testing Summary

| Test Area | Result |
|---|---|
| Mobile – 375px | PASS |
| Tablet – 768px | PASS |
| Desktop – 1440px | PASS |
| F1 – Drive Catalog | PASS |
| F2 – Filters and Sorting | PASS |
| F3 – Drive Details | PASS |
| F4 – Registration | PASS |
| F5 – My Sign-ups | PASS |
| F6 – Theme and Notifications | PASS |
| F7 – Error Handling | PASS |
| Accessibility | PASS |

**Overall Status:** Testing completed.

**Note:** Keep a checkbox marked only if that individual test was actually performed and passed. If a feature was not tested, leave it unchecked.
