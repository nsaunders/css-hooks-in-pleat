import { UiSchema } from "@effect/ui";
import { Html, HtmlHead } from "@effect/ui/html";
import { Global, Style, When } from "@pleat/core";
import { css } from "@pleat/ui";
import { Schema } from "effect";
import { mergeStyles, on, styleSheet } from "./css.ts";

Global.rule("body", {
  margin: 0,
  backgroundColor: "#f6f5f1",
  color: "#242923",
  fontFamily: "system-ui, sans-serif",
});

const layout = Style.make({
  minHeight: "100svh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 24,
});

const button = Style.make(
  mergeStyles(
    {
      minWidth: 160,
      minHeight: 112,
      padding: "20px 40px",
      border: "1px solid #285340",
      borderRadius: 16,
      backgroundColor: "#285340",
      color: "#ffffff",
      fontFamily: "inherit",
      fontSize: 48,
      fontWeight: 600,
      fontVariantNumeric: "tabular-nums",
      cursor: "pointer",
    },
    on("&:hover", {
      backgroundColor: "#1b3e2e",
    }),
    on("&:disabled", { opacity: 0.4, cursor: "not-allowed" }),
  ),
);

const label = Style.make({
  display: "flex",
  alignItems: "center",
  gap: 8,
  fontSize: 16,
  cursor: "pointer",
});

const CounterModel = Schema.Struct({
  count: Schema.Number,
  isDisabled: Schema.Boolean,
});

export const CounterMessage = UiSchema.TaggedEnum({
  ClickedCounter: {},
  ToggledDisable: { checked: Schema.Boolean },
});

export const Counter = Html.component({
  name: "Counter",
  model: CounterModel,
  message: CounterMessage,
}).make({
  init: () => ({ count: 0, isDisabled: false }),
  head: () => [
    HtmlHead.link({
      rel: "stylesheet",
      href: `data:text/css;charset=utf-8,${encodeURIComponent(styleSheet())}`,
    }),
  ],
  update: {
    ClickedCounter: ($) =>
      $.model.isDisabled ? $.model : $.evolve({ count: (count) => count + 1 }),
    ToggledDisable: ($, { checked }) => $.evolve({ isDisabled: checked }),
  },
  view: (h, model) =>
    h.main.pipe(css(layout)).children(
      h.button
        .attr("type", "button")
        .attr("title", "Click to increment")
        .attr("aria-live", "polite")
        .disabled(model.isDisabled)
        .on("click", CounterMessage.ClickedCounter())
        .pipe(css(button))
        .children(String(model.count)),
      h.label.pipe(css(label)).children(
        h.input
          .attr("type", "checkbox")
          .checked(model.isDisabled)
          .on("change", ({ checked }) =>
            CounterMessage.ToggledDisable({ checked }),
          ),
        "Disable counter",
      ),
    ),
});
