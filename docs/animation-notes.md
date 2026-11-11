# Page transition

`src/App.jsx` runs one GSAP timeline. `src/components/Memoji.jsx` loads the PNGs and draws the frame requested by that timeline.

| Time | What happens |
| --- | --- |
| 0–0.20 seconds | The outgoing text, logo and links fade away together. |
| 0–0.46 seconds | The Memoji dips, tilts and swings upward out of view. A small blur builds during the movement. |
| 0.47 seconds | React Router swaps the page while the content is hidden. |
| 0.62–1.40 seconds | The Memoji enters from below and settles into its cropped bottom position with a small bounce. The blur clears. |
| 1.13–1.49 seconds | The incoming page fades into view. |

Going back sends the head down and brings it back from above. Browser Back can interrupt a running transition: the old timeline is cancelled before the new one starts.

For phones, movement uses transforms instead of changing layout dimensions each frame. Blur is limited to the Memoji and capped at 2.5px below 601px. A resize observer updates the resting position after a resize or rotation. Reduced-motion mode skips the movement, blur and fades and shows the destination immediately. Hidden page links are temporarily inert, and keyboard focus moves to the heading after the reveal.

## Companion tutorials

- [Responsive & Accessible Animation with gsap.matchMedia() — GSAP Learning](https://www.youtube.com/watch?v=9gipsKpWozE): the official tutorial covers mobile/desktop conditions and `prefers-reduced-motion`.
- [The ABSOLUTE BEST Way to Make GSAP ScrollTrigger Animations Fully Responsive — Pixel Grid UI](https://www.youtube.com/watch?v=kNTAJJhX-kY&t=290s): the responsive logic starts at 4:50. Its example uses scrolling; this project uses route changes.
- [GSAP's React guide](https://gsap.com/resources/React/): explains `useGSAP` and cleaning up animations when components unmount.

This project reads the screen and reduced-motion preferences with the browser's `matchMedia`, and uses `useGSAP` to manage the animation lifecycle. The two video tutorials supplement the React playlist; their entire example projects are not copied here.

## Fitting the phone screen

The app uses `100dvh` for the visible viewport and includes iPhone safe-area padding. Document scrolling and overscroll are disabled. CSS container queries tighten the layout based on the space remaining inside the screen, including shorter browser-bar layouts. Landscape uses two columns. Links keep a minimum 44px touch target.

A hidden `.memoji-bottom-rest` box reserves the bottom crop. The GSAP timeline measures its position and width instead of using a fixed 874px screen height. A resize observer updates the resting pose when the available height changes, and the animation remeasures its final position on completion.

Checked both pages in Chrome at 320×480, 375×548, 390×663, 390×740, 393×780, and 430×844 portrait sizes, plus 667×320 and 844×390 landscape sizes. Checked both transition directions, changing height during a transition, visible links, bottom crop, and disabled scrolling. Mobile testing is marked complete in the README, which also includes the supplied phone recording.
