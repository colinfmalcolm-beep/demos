# Overnight 2026-12-30, second fix pass: photo frames with blank bands

Checked all 30 looks at 1440 and 390 for a photo frame taller or wider than its photo, a blank band where a caption or label was removed, or a tile that reads as an empty box.

Changed:
- am-building look 4: the middle square photo frame stretched to the row height and showed a cream band under the fireplace photo. The frame now ends where the photo ends.
- york-custom look 4: the bathroom photo stopped 126px short of the bottom of its light panel (a CSS height value was invalid). The photo now fills the panel.
- york-custom look 5: the hero photo stopped 68px short of the right edge of its rounded frame. The photo now fills the frame; the height is unchanged.

Checked and left alone (no visible box or band):
- jj-painting look 1 and tortuga-landscaping look 1 at 390: the shorter 4:3 card sits in a taller grid cell, but the cell has no background or border, so no band shows.
- york-custom look 1 at 1440: the hero photo sits at its own width with page background on both sides. No frame is visible.

No photos, text or layout changed.
