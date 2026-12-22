An SVG drawn in characters: the shape is filled with your phrases, and its edges fade out through `x o c ; : .`

**Consumer provides:** `src` (URL of the SVG), `phrases` and `label` (its accessible name); optional `columns` (default 52).

- The phrases run on from one another in caps, without spaces, and repeat until the shape is full. Add the page's name as one of them and every page gets its own version.
- Only the shape counts. Colours in the SVG are ignored, and the text is set in `brand-text`.
- The SVG needs a `width` and a `height`, and has to come from the same origin or a `data:` URI.
- More `columns` show more detail. Below about 30 a curve stops reading as one.
- It is drawn in the browser, so it is empty until the script runs.

Don't: use it smaller than about 200px wide. That is what the SVG is for.
