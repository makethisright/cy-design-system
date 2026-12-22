Capsule loader: three accent pills stepping in sequence, plus a tracked caption. The one place `radius-pill` is used on something bigger than a dot.

**Consumer provides:** optional `label` (default `Syncing`; `""` hides it).

- Steps, not easing: each pill blinks on a 320ms beat. Motion stops under `prefers-reduced-motion`.
- Announces politely via `role="status"`.
- Use for waits over ~400ms. Under that, show nothing.

Don't: recolour the pills to signal states, or show more than one loader per region.
