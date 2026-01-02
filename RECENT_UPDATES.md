# Recent Updates - The Neuro-Coach Method

## Summary of Changes

This document summarizes all the major updates made to the coaching app.

---

## 1. GitHub Deployment Ready

**Status**: ✅ Complete

The app is now ready to deploy to GitHub Pages for live access anywhere in the world.

### Files Created:
- `.gitignore` - Excludes unnecessary files from version control
- `README.md` - Project documentation
- `DEPLOYMENT.md` - Step-by-step deployment instructions
- Git repository initialized with first commit

### How to Deploy:
1. Create a GitHub repository
2. Push code using commands in DEPLOYMENT.md
3. Enable GitHub Pages in repository settings
4. App will be live at `https://yourusername.github.io/coaching-app/`

### Important Notes:
- GitHub Pages uses localStorage (browser-based storage)
- Each coach/device has separate data
- Use Backup & Restore feature regularly
- For production with database, deploy to Railway/Render later

---

## 2. Settings Page - Company Branding & Report Templates

**Status**: ✅ Complete

New Settings page allows you to customize company branding and report templates.

### Features:

#### Company Details Tab:
- **Company Name** - Used in reports and throughout app
- **Company Logo Upload** - PNG/SVG, max 2MB
  - Appears on reports
  - Shows next to Control Tower on dashboard
  - Replace/remove anytime

#### Report Templates Tab:
- **BASIS™ Assessment Report**:
  - Custom header text
  - Custom footer text (supports {year}, {companyName}, {coachName} variables)
  - Toggle: Include Coach Name
  - Toggle: Include Date
  - Toggle: Include Page Numbers

- **Progress Report**:
  - Custom header text
  - Custom footer text
  - Toggle options for coach name and date

#### Branding & Colors Tab:
- **Primary Color** (Phase 1) - Default: #3b82f6 (Blue)
- **Secondary Color** (Phase 2) - Default: #8b5cf6 (Purple)
- **Accent Color** (Phase 3) - Default: #ec4899 (Pink)
- Live preview of color changes
- Used in journey phases, reports, and dashboard

### Access:
Navigate to Settings via top navigation or go to `settings.html`

### Files Created:
- `settings.html` - Settings page
- `js/settings.js` - Settings logic
- `css/settings.css` - Settings styling

---

## 3. Client Photo Upload

**Status**: ✅ Complete

Coaches can now upload photos for each client.

### Features:
- Upload client photo in Client Details tab
- Accepts: JPG, PNG, GIF (max 5MB)
- Photo displays:
  - In sidebar when viewing client
  - On client cards (future enhancement)
- Remove photo option
- Fallback: Colored circle with client's initials

### How to Use:
1. Open any client
2. Go to "Details" tab
3. Click "📷 Upload Photo"
4. Select image file
5. Photo saves automatically

### Technical Details:
- Photos stored as base64 in localStorage
- Added `client.photo` field to client data model
- Functions: `handleClientPhotoUpload()`, `removeClientPhoto()`

---

## 4. Client Status Management

**Status**: ✅ Complete

Client status field upgraded from text input to dropdown with predefined statuses.

### Status Options:
1. **Active** - Currently working with client
2. **Archived** - Completed or no longer active
3. **On Hold** - Temporarily paused
4. **Completed** - Journey finished successfully

### Features:
- Dropdown in Client Details tab
- Dashboard automatically filters by status:
  - "Active Clients" tab shows Active/On Hold clients
  - "Past Clients" tab shows Archived/Completed clients
- Update status anytime to move clients between tabs

### Usage:
1. Open client
2. Go to Details tab
3. Select status from dropdown
4. Save details
5. Client appears in appropriate dashboard tab

---

## 5. Journey Structure Updates

**Status**: ✅ Complete

Major restructuring of the 16-step journey.

### Changes:

#### Step 7 Renamed:
- **Old**: "The Dashboard"
- **New**: "The Cockpit" 🎛️
- Description: "Your personal flight control center and metrics dashboard"

#### New Step 8 Added:
- **Personal Driving Dynamics (PDD)** ⚙️
- Phase: Phase 2
- Description: "Understand your core motivators and behavioral drivers"
- Purpose: Reveals what truly motivates you, identifies driving forces, aligns actions with intrinsic motivation

#### Journey Now Has 17 Steps:

**Phase 1: Foundation** (Steps 1-6)
1. 4 Quadrant Exercise ➕
2. Present-Gap-Future 🎯
3. Flight Plan ✈️
4. Deep Dive 🔍
5. Ecochart 🌐
6. Assessments 📊

**Phase 2: Transformation** (Steps 7-12)
7. The Cockpit 🎛️ _(renamed)_
8. Personal Driving Dynamics (PDD) ⚙️ _(NEW)_
9. Psychoeducation 🧠 _(was Step 8)_
10. MLNP 🧬 _(was Step 9)_
11. Reassess 🔄 _(was Step 10)_
12. Revisit ↩️ _(was Step 11)_

**Phase 3: Mastery** (Steps 13-17)
13. The Dream-Spot 💭 _(was Step 12)_
14. Values & Beliefs ⚖️ _(was Step 13)_
15. Success Traits ⛰️ _(was Step 14)_
16. Curiosity, Passion, Purpose 🎯 _(was Step 15)_
17. Creativity and Flow ⚡ _(was Step 16)_

### Files Updated:
- `js/journey-data.js` - Journey structure, step definitions
- `js/journey-exercises.js` - Exercise routing, renamed renderCockpitReview(), added renderPDD()
- `js/journey-helpers.js` - Updated MLNP completion to move to step 11
- `index.html` - Updated step count to 17

### Impact:
- All existing client data remains intact
- Progress percentages recalculated based on 17 steps
- New clients start with 17-step journey
- Step 8 (PDD) currently shows placeholder - ready for your specification

---

## Files Modified Summary

### New Files:
- `.gitignore`
- `README.md`
- `DEPLOYMENT.md`
- `settings.html`
- `js/settings.js`
- `css/settings.css`
- `RECENT_UPDATES.md` (this file)

### Modified Files:
- `js/journey-data.js` - 17 steps, Cockpit rename, PDD added
- `js/journey-exercises.js` - Updated routing, step numbers
- `js/journey-helpers.js` - Updated MLNP completion
- `js/clients.js` - Photo upload, sidebar photo display, status dropdown
- `index.html` - Step count updated to 17

---

## Next Steps (Recommendations)

1. **Test the app** - Verify all features work correctly
2. **Deploy to GitHub Pages** - Follow DEPLOYMENT.md instructions
3. **Specify Step 8 (PDD)** - What exercises/content for Personal Driving Dynamics?
4. **Complete remaining steps** - Steps 9, 11-17 need exercise content
5. **Production deployment** - When ready for multi-coach use with database

---

## Data Safety Notes

- **GitHub Pages**: Data stored in browser localStorage
  - Use Backup & Restore regularly
  - Each browser/device has separate data
  - Clearing browser data = data loss

- **Production Deployment**: When you deploy to Railway/Render:
  - PostgreSQL database for permanent storage
  - Multi-coach authentication
  - Centralized data management
  - Automatic backups

---

## Questions or Issues?

If you encounter any issues or have questions about these updates:
1. Check the relevant documentation file (README.md, DEPLOYMENT.md)
2. Review this file for feature details
3. Test in a browser to verify functionality

All code is now committed to git and ready for deployment!
