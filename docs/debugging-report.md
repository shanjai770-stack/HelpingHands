
# HelpingHands – Debugging Report

**Project:** Volunteer Drive Sign-up Portal  
**Testing Date:** 01 January 2027  
**Browser:** Google Chrome / Microsoft Edge  
**Device:** Desktop and responsive mobile viewports

---

## Bug 1 – Location and Skills Filters Were Empty

**Problem:**  
Location and skills dropdowns initially showed only their default options.

**Cause:**  
The filter options depended on drive data being loaded.

**DevTools Investigation:**  
Checked the browser Console and inspected the drive data.

**Fix:**  
Ensured drive data was loaded before populating the filter options.

**Status:** Fixed.

---

## Bug 2 – Volunteer Skills Checkbox Alignment

**Problem:**  
Skills checkboxes and their labels were not aligned properly.

**Cause:**  
Existing form styles affected checkbox layout.

**DevTools Investigation:**  
Used the Elements panel to inspect checkbox and label styles.

**Fix:**  
Added specific checkbox alignment styles in `components.css`.

**Status:** Fixed.

---

## Bug 3 – Drive Data Variable Error

**Problem:**  
The browser Console displayed `drive is not defined` during testing.

**Cause:**  
An incorrect variable name was entered while testing the drive data.

**DevTools Investigation:**  
Checked the Console error and compared the variable name with `data.js`.

**Fix:**  
Used the correct variable name, `drives`.

**Status:** Fixed.

---

## Additional Issues

No additional issues documented.

---

## Testing Summary

| Item | Details |
|---|---|
| Project | HelpingHands |
| Browser | Chrome / Microsoft Edge |
| Device | Desktop and responsive mobile viewports |
| Developer Tools | Console, Elements and Sources |
| Mobile Testing | 375px – Passed |
| Tablet Testing | 768px – Passed |
| Desktop Testing | 1440px – Passed |
| Final Testing Date | 01 January 2027 |

---

## Final Result

Three identified development issues were documented and fixed.

Responsive testing was completed at 375px, 768px and 1440px.

The project is ready for the remaining accessibility, validation and deployment checks.
