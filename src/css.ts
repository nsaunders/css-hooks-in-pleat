import { createHooksSystem } from "@css-hooks/core";
import { Declarations } from "@pleat/core";

const { createHooks, mergeStyles } = createHooksSystem<Declarations>();

export { mergeStyles }

export const { styleSheet, on } = createHooks("&:hover", "&:disabled");
