# Worked design decisions

## Similar code with different contracts

A scaffolder and a validator both have a function named `normalizeName`. The scaffolder turns a free-form label into a usable directory name. The validator checks whether an existing declaration is legal. Both perform Unicode normalization and trim surrounding whitespace.

Run the same input through both paths before extracting a common function.

| Input | Scaffolder | Validator for directory `demo-skill` |
| --- | --- | --- |
| `Demo_Skill` | Create `demo-skill`. | Report invalid spelling and a directory mismatch. |
| ` demo-skill ` | Create `demo-skill`. | Accept the trimmed name. |

Sharing the scaffolder's transformation would silently accept an invalid declaration. Sharing only the validator's transformation would make the scaffolder reject useful labels. Keep generation and validation distinct. Share a smaller rule only when both paths must evolve together. A mode flag would force every caller to choose the right policy again.

## Choosing an interface for paginated exports

Two exporters consume every record through `fetchPage(token)`. An empty page can carry a next token. A later fetch can fail after some records have already been written. Existing users of the page API must keep working.

| Same scenario | Retain the page API and both loops | Add a record iterator over the page API |
| --- | --- | --- |
| Export all records | Each exporter controls batching and can save its position. | Each exporter consumes records. The iterator owns termination. |
| Empty page with a token | Both loops must advance, even with zero records. | One loop follows the token until the service signals completion. |
| Fetch fails after output begins | Each exporter knows the last complete page and can report partial progress. | The iterator must propagate failure. The exporter still owns partial output. |
| Service changes its end marker | Audit both loops and any persisted tokens. | Adapt the iterator for both exporters. Existing direct page users still need review. |
| Maintenance | No new public surface. Two loops need matching edge-case coverage. | One shared loop and a new contract for cancellation and partial output. |

For sequential export, choose the iterator and retain the page API for existing clients. The exporters no longer interpret termination markers. The new risk is mistaking a partial stream for a successful export. Make the failure contract explicit.

> Yield records in service order. Fetch pages on demand. A fetch failure ends the stream with an error. Records already yielded remain with the caller. Closing the stream cancels any pending fetch.

Check an empty intermediate page followed by a record, a failure after the first record, and early cancellation. If clients must commit a page and its checkpoint together, prefer the page interface with opaque checkpoints. Hiding that boundary would deprive callers of a decision they own.

## When to leave the design alone

A team wants a pluggable encoder registry because one more command now writes the same archive format. Both commands can already call `writeArchive(entries, output)`. The writer owns framing, checksums, and cleanup. Adding a command does not introduce a new format.

Keep the writer. Removing the proposed registry loses no current capability. Adding it would introduce registration order, lookup failures, and a new startup dependency. Verify that both commands produce archives the existing reader can open. Reconsider dispatch if users later need to choose among independently installed encoders at runtime.
