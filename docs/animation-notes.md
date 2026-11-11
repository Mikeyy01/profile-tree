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

Phone-sized Chrome layouts have been checked. Testing on a physical iPhone or Android device is still on the README checklist.
