# Care Kutumba FE

Frontend plugin for [CARE](https://github.com/ohcnetwork/care_fe) that adds
Karnataka Kutumba beneficiary lookup and family-data autofill during patient
registration, plus a sync action on existing patient records.

## Documentation

Detailed docs are maintained on the internal Confluence (access required):

- [Kutumba Overview](https://openhealthcarenetwork.atlassian.net/wiki/spaces/CPLUG/pages/45318175/Kutumba+overview)
- [Care Kutumba BE — Dev Setup](https://openhealthcarenetwork.atlassian.net/wiki/spaces/CPLUG/pages/45547543/Care+Kutumba+BE+dev+setup)
- [Care Kutumba FE — Dev Setup](https://openhealthcarenetwork.atlassian.net/wiki/spaces/CPLUG/pages/45252655/Care+Kutumba+FE+dev+setup)
- [Deploying Care Kutumba](https://openhealthcarenetwork.atlassian.net/wiki/spaces/CPLUG/pages/45613077/Deploying+Care+Kutumba)
- [Flow Demo Videos](https://openhealthcarenetwork.atlassian.net/wiki/spaces/CPLUG/pages/46006377/Flow+Demo+Videos)

> These pages are internal. If you need access, please contact the maintainers.

## Related repositories

- Backend plugin: [care_kutumba](https://github.com/10bedicu/care_kutumba)
- Host app: [care_fe](https://github.com/ohcnetwork/care_fe)


## Quick start


```sh
npm install

cp .env.example .env   # fill in REACT_* vars (see FE Dev Setup)

npm run start
```
​

For full setup, environment variables, and host integration steps, see the
[Care Kutumba FE — Dev Setup](https://openhealthcarenetwork.atlassian.net/wiki/spaces/CPLUG/pages/45252655/Care+Kutumba+FE+dev+setup)
page.

## Configuration

Each setting is read from two places, in this order:

1. The plug's `config` in care_fe's App Setup. No rebuild is needed.

   ```json
   "config": {
     "REACT_KUTUMBA_BPL_TAG_ID": "<tag id>",
     "REACT_KUTUMBA_AUTO_SUBMIT_ON_FILL": true
   }
   ```

2. The build-time `.env` file. See `.env.example` for the keys.

An empty value in App Setup falls back to `.env`. The plug must be registered
as `care_kutumba_fe`.

## UI and styling

The plugin follows the CARE design system (CareUI) and requires care_fe 3.1 or
later. Sync also requires a CARE 3.1 backend: tags are sent in the 3.1 request
shape (`{ tag }` objects), which earlier backends reject.

- `src/components/ui/` holds copies of care_fe's CareUI primitives (built on
  `@base-ui/react`). When care_fe updates a primitive, copy it again and keep
  the plugin adaptations: `className={SCOPE_CLASS}` on every `Portal`, and no
  `autoSpace` option on `Input`.
- The plugin defines no theme of its own. `src/careui.css` maps Tailwind's theme
  keys to the host's CSS variables, so colours, radii, fonts, dark mode and the
  accessibility themes follow care_fe. Use semantic utilities (`bg-background`,
  `text-muted-foreground`, `border-border`), not raw palette colours.
- Utilities are scoped to `.care-kutumba-fe-container` so they cannot affect
  the host. Wrap the root of every pluggable component in `<KutumbaScope>`.
- `vite.config.mts` aliases `use-sync-external-store/shim` to `src/shims/`.
  Without it, a second copy of React is bundled and the Base UI components
  crash at runtime.
- `@tanstack/react-router` is shared with the host. care_fe no longer provides
  `raviger`.

## License

MIT
