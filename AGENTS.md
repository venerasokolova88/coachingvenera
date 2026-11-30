<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All site copy lives in `src/lib/i18n.ts` as one typed dictionary per language (bg, en); components never hardcode user-facing text, so both languages stay in sync.
- Pages live under the `/$lang` route segment (`/bg/...`, `/en/...`) and `/` redirects to the default language, so each language has its own crawlable URL and head() metadata.
- Colors, fonts and gradients are tokens in `src/styles.css`; components use those tokens and button variants instead of raw color classes.
- Course prices use numeric euro constants shared by the page and tests, so displayed amounts have one source of truth.
- The shared Logo uses the supplied symbol in the header and complete artwork on a light footer surface; CDN logo URLs use the Lovable hosting origin so external deployments can load them.
