## Color Tokens Light
| Token | Value | Usage |
|---|---|---|
| `--sds-color-text-default-default` | `rgba(30, 30, 30, 1)` | primary body text |
| `--sds-color-text-default--secondary` | `rgba(117, 117, 117, 1)` | secondary and helper text |
| `--sds-color-text-default-tertiary` | `rgba(179, 179, 179, 1)` | tertiary text to be used as third option in text hierarchy |

### Rules
- Never use raw hex values in component code. Always reference a token.
- `--sds-color-background-brand-default` is for interactive elements only — do not use it for decorative color.
- Background colors never use brand tokens directly; use the `neutral-default` or `-secondary` variants.