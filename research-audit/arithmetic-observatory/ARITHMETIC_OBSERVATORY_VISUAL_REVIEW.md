# Visual and interaction review

The evidence comes from Chromium on the local website and the supplied offline HTML. Chrome's viewport, touch, device scale and reduced-motion settings cover useful browser conditions. They cannot reproduce every physical display, operating system, screen reader or browser engine. The reference images below are actual screenshots.

## Round 1. Structure

[Original desktop](screens/original-1440.png) · [Original narrow view](screens/original-390.png) · [Early landing](screens/first-entry1440.png) · [Early Divisors](screens/first-divisors1440.png)

The original was effective on a wide screen. The radial scales, warm route through the divisor lattice, dim outlines and small prime key carried real meaning. Its fixed shell assumed that the reader could see a whole drawing and tool strip at once. On a narrow phone the labels relied heavily on eyesight and pointer precision. It lacked permanent addresses for individual observations and a public path from a live diagram to a source record.

The first native pass gave each instrument a separate route, a common control sequence, a reading section and source links. The ten questions on the landing page let visitors choose a mathematical problem before learning the instrument names. The original material still has a visual identity within the site's graphite, brass, serif and cyan language. I checked the entry and all ten default views at 1,440 and 390 pixels, including the full mobile scroll. Early development captures show the Next development badge and occasionally unloaded illustrations below the fold.

## Round 2. Mathematical presentation

[Early Rotation](screens/first-rotation390.png) · [Revised Rotation formula at 320](screens/second-rotation.png) · [Revised Motion formula](screens/second-motion.png) · [Independent drawing checks](math-checks.json)

Two formulas were wider than their opening mobile frames. Splitting Rotation into the definition and value of the height gain, and Motion into a local direction and its index, removed that burden. The two-line expressions still have one accessible mathematical representation. The final test measures the actual formula region at each width. It also checks for MathML and KaTeX errors. The numerical readout is actual document text.

The supplementary plates record original outputs. The following live observations use the corrected implementation.

| Instrument | Visual test |
|---|---|
| Divisors | The four stages below light the divisors of 12 by total prime multiplicity. Log heights retain the true order. |
| Residues | [Two axes](screens/production-05_Two_axes.png) shows five factors at depth one. The second box for 2 on the first axis still lies beyond the cut. |
| Image | [Full](screens/production-06_Shared_point.png) and [motion](screens/production-07_Motion_filter.png) keep the disk fixed while the congruence changes. The overlap is over a full period, independent of the drawn window. |
| Scale | The sign of the real bar is opposite to the net finite contribution. Equal inputs no longer give the same printed label at two different heights. |
| Flags | [Tripod](screens/production-10_Tripod.png) distinguishes the three path lengths from the straight triangle behind them. Prime and depth are available on the cut surface. |
| Rotation | [Same angle](screens/production-12_Collision.png) pairs equal projections with different denominators. Field notes on the single return include exact vectors. |
| Motion | [Dual](screens/production-14_Dual.png) distinguishes the allowed points from excluded ones. [Primitive sum](screens/production-19_ABC.png) marks the inactive prime with a cross. |
| Marks | The label for zero follows its bead. [Recovery](screens/production-16_Candidates.png) displays the candidate count numerically and supports lookup of a residue. |
| Signs | [Impossible case](screens/production-18_Obstruction.png) uses a labelled schematic, and the panning instruction replaces the spatial turn control. |
| Tensors | [First cut](screens/production-21_Cut.png) shows the nonzero columns and labels omitted zero columns. Nonzero triple entries are available via the inspector. |

## Round 3. Composition

[Entry at 1,440](screens/production-entry-1440.png) · [Large desktop](screens/production-entry-1920.png) · [Small screen](screens/production-entry-390.png)

The hero uses an actual opening render at 210. Its purpose is to pose a question the visitor can answer immediately. Placing the ten questions in an ordered list kept attention on that drawing. The film initially left an empty player with preloading disabled. A frame at 45.2 seconds now previews the equal-angle observation. A transcript with timed experiment links is available even if the film is unavailable.

On instruments the matte drawing area has no overlay controls obscuring labels. Captions, playback, camera and point readings occupy their own lines. The drawing remains near the controls on tall displays. Expanding point details removes sticky positioning. The layout changes to five columns of instrument links on tablets, then prioritises the drawing and touch controls on phones. A live numeric line above playback, reflowable phone legends and a text inspector reduce reliance on tiny canvas type. Dense states can still require zoom or a direct point search.

## Round 4. Interaction and animation

[Mobile Follow A](screens/production-follow-mobile.png) · [Interaction record](production-journey.json) · [Control sweeps](production-instruments.json)

The browser followed 13 and 29 at depth four from Residues to Rotation, selected a prime in Follow A, opened the exact vector, jumped to Image, checked both congruences, changed depth and reopened a link after a long rotation and pan. It exercised fullscreen, PNG export, a point search and activation, direct pointer selection and a touch at the mathematical origin. That origin lies at drawing coordinate (460, 305). A tap at the canvas centre instead hits the point one unit below.

Keyboard checks covered input commits, focus on the drawing, arrow stepping, zoom, pan, rotation, Space, Escape and dialog focus return. A focused range input retains its ordinary arrow controls. Playback stops on direct changes. The reduced-motion run observed a stationary scene at rest followed by explicit stepped playback. The slider and buttons work without an automatic sweep. The display keeps discrete mathematical observations distinct. The travelling lights on two instruments accompany user-requested playback only.

| Layer 0 | Layer 1 |
|---|---|
| ![Just the unit](screens/production-sequence-0.png) | ![Primes two and three](screens/production-sequence-1.png) |
| **Layer 2** | **Layer 3** |
| ![Four and six](screens/production-sequence-2.png) | ![The complete interval up to twelve](screens/production-sequence-3.png) |

## Round 5. Production

The [layout ledger](production-layout.json) covers ten dimensions for each of the eleven pages. All measurements use CSS pixels. The desktop cases include 1,920 × 1,080, 1,440 × 1,024 and 1,280 × 800. The remaining cases are 981 × 740, 844 × 390 and 667 × 375 landscape, 768 × 1,024, 740 × 760, 390 × 844 and 320 × 710. The test opens both dialogs and text inspection at the narrow end, checks body and control bounds, verifies formula fit and waits for the backing canvas size to match the resized display. The separate touch context uses a device scale of two.

[Tablet Flags](screens/production-flags-768.png) · [Laptop Marks](screens/production-marks-1280.png) · [Landscape Rotation](screens/production-rotation-844.png) · [Image at 320](screens/production-image-320.png) · [Plate results](production-plates.json)

A second pass through the release images identified a touch problem. The [earlier landscape view](screens/earlier-rotation-844.png) put most of the available screen inside the rotation target. On still narrower screens there could be no room to swipe down the page. Short landscape views now preserve the drawing's proportions and reserve scrollable space on both sides. The touch check sends a real sequence of browser touch events beside the canvas at 667 × 375 and measures the resulting page movement. The phone key also appears in short landscape views. Full screen remains available for closer inspection.

The Tensors inspector now identifies the left and right arrays independently, describes the sorted row counts and locates each nonzero entry in every cut. A reader can search by side and follow the cycle described in the guide. The [access checks](production-access.json) cover control names, canvas descriptions, visible keyboard focus, sampled foreground and background pairs, reflow at doubled pixel density and separate visual viewport magnification.

The automated checks sample the rendered image, press controls and inspect the numerical outputs. Human-readable text and guided examples are also part of the experience. No assertion of pixel identity across machines or accessibility certification follows from these tests.
