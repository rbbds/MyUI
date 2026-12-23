# Update to MyUI 2.0.0

Version 2.0.0 removes the old names that were deprecated in 1.x. The look, the tokens and the Figma components are the same as in 1.21.0.

```bash
npm install @rbbds/ui@2
```

`npm update` does not do this: it stays on 1.x.

Are you on 1.20 or older? You also get the changes of the versions in between. Read those in `CHANGELOG.md`. For example, a small Footer looks different on tablet widths since 1.21.0.

## Let your AI assistant do it

Install the new version, then give your assistant this prompt:

> Update this project to @rbbds/ui 2.0.0. Read node_modules/@rbbds/ui/MIGRATION-2.0.md first. Find every MyUI component that uses an old name from the tables and change it to the new name. Also check props that are passed with a spread, such as {...props}. Do the section "Check this first" by hand, file by file. Run the type check. If there are no old names, change nothing and say so. At the end, list every file you changed and everything you are not sure about.

## Check this first: onChange on three fields

`SearchInput`, `PasswordInput` and `Slider` still have `onChange`, but it now gets the native change event, like Input. It used to get the value. TypeScript finds most of these. Plain JavaScript gives no error, so search for them.

```tsx
// 1.x
<SearchInput label="Search" value={query} onChange={setQuery} />

// 2.0.0: the value
<SearchInput label="Search" value={query} onValueChange={setQuery} />

// 2.0.0: the event
<SearchInput label="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
```

Use `onValueChange` when in doubt. The clear button and Escape in SearchInput only call `onValueChange`.

## onChange is now onValueChange

The arguments stay the same.

Plain JavaScript gives no error. ButtonGroup, Tabs and RangeSlider pass unknown props to the element, so an old `onChange` there does nothing or gets an event instead of the value. Search for every name in this table.

| Component | Old | New |
| --- | --- | --- |
| AddressFields | `onChange` | `onValueChange` |
| ButtonGroup | `onChange` | `onValueChange` |
| Calendar | `onChange` | `onValueChange` |
| Combobox | `onChange` | `onValueChange` |
| CountrySelect (`@rbbds/ui/flags`) | `onChange` | `onValueChange` |
| DatePicker | `onChange` | `onValueChange` |
| DateRangePicker | `onChange` | `onValueChange` |
| FilterGroup | `onChange` | `onValueChange` |
| QuantityStepper | `onChange` | `onValueChange` |
| RangeSlider | `onChange` | `onValueChange` |
| Tabs | `onChange` | `onValueChange` |
| VariantPicker | `onChange` | `onValueChange` |
| VerificationCode | `onChange` | `onValueChange` |

## Single texts are now in labels

Put all texts of one component in one object: `closeLabel="Close"` is now `labels={{ close: 'Close' }}`. A text that was a function stays a function.

Take care with these:

- **Tag and DocumentItem:** the old prop was a text, the new label is a function. `removeLabel="Remove filter"` is now `labels={{ remove: () => 'Remove filter' }}`. A plain text here breaks the page.
- **Chart** keeps `minLabel`, `maxLabel` and `valueLabel`. **NavItem** keeps `countLabel`.
- Plain JavaScript gives no error for an old name: the English default text comes back. Check the texts for screen readers too.

| Component | Old | New |
| --- | --- | --- |
| Alert | `closeLabel` | `labels={{ close }}` |
| Banner | `closeLabel` | `labels={{ close }}` |
| Banner | `regionLabel` | `labels={{ region }}` |
| Breadcrumbs | `backLabel` | `labels={{ back }}` |
| Breadcrumbs | `homeLabel` | `labels={{ home }}` |
| Calendar | `nextLabel` | `labels={{ next }}` |
| Calendar | `previousLabel` | `labels={{ previous }}` |
| Calendar | `switchViewLabel` | `labels={{ switchView }}` |
| Checklist | `progressLabel` | `labels={{ progress }}` |
| ChecklistItem | `doneLabel` | `labels={{ done }}` |
| Combobox | `toggleLabel` | `labels={{ toggle }}` |
| CommandMenu | `hintLabels` | `labels={{ navigate, select, close }}` |
| CopyInput | `copiedLabel` | `labels={{ copied }}` |
| CopyInput | `copiedMessage` | `labels={{ copiedMessage }}` |
| CopyInput | `copyLabel` | `labels={{ copy }}` |
| DatePicker | `calendarLabel` | `labels={{ calendar }}` |
| DateRangePicker | `dialogLabel` | `labels={{ dialog }}` |
| DocumentItem | `downloadLabel` | `labels={{ download }}`, now a function: `(title) => string` |
| DocumentItem | `unreadLabel` | `labels={{ unread }}` |
| DualSidebar | `collapseLabel` | `labels={{ collapse }}` |
| DualSidebar | `railFooterLabel` | `labels={{ railFooter }}` |
| DualSidebar | `railLabel` | `labels={{ rail }}` |
| FileUpload | `actionLabel` | `labels={{ action }}` |
| FileUpload | `dropLabel` | `labels={{ drop }}` |
| Header | `menuLabel` | `labels={{ menu }}` |
| Header | `menuTitle` | `labels={{ menuTitle }}` |
| MetricCard | `trendLabels` | `labels` (the same object) |
| Modal | `closeLabel` | `labels={{ close }}` |
| NotificationButton | `countLabel` | `labels={{ count }}` |
| NotificationItem | `unreadLabel` | `labels={{ unread }}` |
| NotificationPanel | `markAllLabel` | `labels={{ markAll }}` |
| Pagination | `nextLabel` | `labels={{ next }}` |
| Pagination | `pageLabel` | `labels={{ page }}` |
| Pagination | `pageStatus` | `labels={{ pageStatus }}` |
| Pagination | `previousLabel` | `labels={{ previous }}` |
| PasswordInput | `hideLabelText` | `labels={{ hide }}` |
| PasswordInput | `showLabel` | `labels={{ show }}` |
| Popover | `closeLabel` | `labels={{ close }}` |
| ProductCard | `addToCartLabel` | `labels={{ addToCart }}` |
| PromoCode | `buttonLabel` | `labels={{ apply }}` |
| QuantityStepper | `decreaseLabel` | `labels={{ decrease }}` |
| QuantityStepper | `increaseLabel` | `labels={{ increase }}` |
| RangeSlider | `maxLabel` | `labels={{ max }}` |
| RangeSlider | `minLabel` | `labels={{ min }}` |
| SearchInput | `clearLabel` | `labels={{ clear }}` |
| Sidebar | `collapseLabel` | `labels={{ collapse }}` |
| Sidebar | `expandLabel` | `labels={{ expand }}` |
| Sidebar | `footerLabel` | `labels={{ footer }}` |
| Slideout | `closeLabel` | `labels={{ close }}` |
| Stepper | `statusLabels` | `labels={{ complete, current, upcoming }}` |
| TableBulkActions | `clearLabel` | `labels={{ clear }}` |
| TableBulkActions | `countLabel` | `labels={{ count }}` |
| Tag | `removeLabel` | `labels={{ remove }}`, now a function: `(label) => string` |

## Other names

Only change the components in this table. FeatureItem, PricingCard and BottomNavigation keep `action`. DropdownMenu, Popover and FilterGroup keep `defaultOpen`. Input, Button and MediaTile keep `type`. PasswordInput has its own `showLabel`: see the table with texts.

| Component | Old | New |
| --- | --- | --- |
| Accordion | `defaultOpen` | `defaultValue` |
| Banner | `action` | `actions` |
| Card | `action` | `actions` |
| Card | `elevated` | `elevation="lg"` |
| CartSummary | `action` | `actions` |
| ChecklistItem | `action` | `actions` |
| DescriptionItem | `action` | `actions` |
| DescriptionList | `action` | `actions` |
| DocumentList | `action` | `actions` |
| Header | `navLabel` | `label` |
| Header (`links[]`) | `icon` | Remove it. It was not shown anymore. |
| MegaMenuFeatured | `action` | `actions` |
| SearchInput | `showLabel` | `hideLabel={false}` |
| Sidebar | `navLabel` | `label` |
| SidebarUser | `action` | `actions` |
| Tabs | `type` | `variant` |
| VariantPicker | `type` | `variant` |

The hook `useDismiss` is removed. It was only for internal use.
