# Assembly Explorer
- Store make/buy classification and sourcing on the part, not the BOM relationship, so repeated occurrences share one source of truth.
- Keep sourcing unknown until explicitly entered; a drawing reference alone does not establish manufacture or purchase.
- Normalize sourcing through the shared assembly type helpers so the editor and flowchart use consistent manufacturing-location and supplier rules.
- Resolve finished-assembly selection through the shared side-aware helper, preferring the same drawing family, so side filters cannot leave an opposite-side root selected.

# NPI reporting
- Apply the shared site-aware NPI filter in group previews and PDF datasets; PlainView's uploaded reporting population includes all flags to match its site dashboard.
- Use the shared NRE classification helper on normalized part numbers in dashboards and PDF aggregations, so saved rows and future uploads use the same rule without rewriting source data.
- Parse ERP order dates through the shared date helper and preserve text dates during delimited upload, so day/month values are neither discarded nor swapped by spreadsheet inference.