/**
 * src/ui-generated/manifest.ts
 * Component registry — tracks every AI-generated component, its contract props,
 * integration status, and the path to its developer-owned container.
 *
 * Source: Figma — design-System-shadcn (node 605-1271)
 * Extracted: 2026-03-23
 *
 * ⚠️ This file is AI-OWNED. Always update it when generating a new component.
 * Status lifecycle: 'needs-container' → 'integrated'
 */

// ─── Manifest Types ──────────────────────────────────────────────────────────

/** Integration status of a generated component */
export type ComponentStatus = 'needs-container' | 'integrated' | 'deprecated';

/** A single component entry in the manifest */
export interface ManifestEntry {
  /** Component display name */
  name: string;
  /** Path to the generated component file (relative to src/) */
  generatedPath: string;
  /** Path to the developer container file (relative to src/), or null if not yet created */
  containerPath: string | null;
  /** Current integration status */
  status: ComponentStatus;
  /** List of required prop keys from the component's TypeScript interface */
  contractProps: string[];
  /** ISO date string when this entry was last updated */
  updatedAt: string;
  /** Optional description of what this component renders */
  description?: string;
  /** Figma COMPONENT_SET node ID */
  figmaNodeId?: string;
  /** Variants available in Figma */
  figmaVariants?: Record<string, string[]>;
}

// ─── Component Registry ───────────────────────────────────────────────────────

/**
 * The full registry of all AI-generated components.
 * Add a new entry here every time a *.generated.tsx file is created.
 *
 * Components are grouped by category:
 *   Inputs & Forms | Display | Overlay | Navigation | Layout
 */
export const componentManifest: ManifestEntry[] = [

  // ── Inputs & Forms ──────────────────────────────────────────────────────────

  {
    name: 'Button',
    generatedPath: 'ui-generated/components/Button.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['label', 'onClick', 'variant', 'size', 'disabled', 'isLoading', 'icon'],
    updatedAt: '2026-03-23',
    description: 'Interactive button atom with 6 variants (default, secondary, destructive, outline, ghost, link) and 4 sizes (sm, default, lg, icon)',
    figmaNodeId: '612:5294',
    figmaVariants: {
      Variant: ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'],
      Size:    ['sm', 'default', 'lg', 'icon'],
      State:   ['default', 'hover', 'disabled'],
    },
  },

  {
    name: 'Input',
    generatedPath: 'ui-generated/components/Input.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['id', 'name', 'label', 'value', 'onChange', 'placeholder', 'required', 'disabled', 'errorMessage', 'helperText', 'type'],
    updatedAt: '2026-03-23',
    description: 'Text input field with label, helper text, and error state',
    figmaVariants: {
      State: ['default', 'filled', 'disabled'],
    },
  },

  {
    name: 'Textarea',
    generatedPath: 'ui-generated/components/Textarea.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['id', 'name', 'label', 'value', 'onChange', 'placeholder', 'required', 'disabled', 'errorMessage', 'helperText', 'rows'],
    updatedAt: '2026-03-23',
    description: 'Multi-line text area with label, helper, and error state',
    figmaVariants: {
      State: ['default', 'filled', 'disabled'],
    },
  },

  {
    name: 'Checkbox',
    generatedPath: 'ui-generated/components/Checkbox.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['id', 'label', 'checked', 'onCheckedChange', 'disabled', 'helperText'],
    updatedAt: '2026-03-23',
    description: 'Checkbox with label, checked/indeterminate/unchecked states',
    figmaVariants: {
      Checked:  ['true', 'false'],
      Disabled: ['true', 'false'],
    },
  },

  {
    name: 'Radio',
    generatedPath: 'ui-generated/components/Radio.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['id', 'label', 'value', 'optionValue', 'onChange', 'disabled'],
    updatedAt: '2026-03-23',
    description: 'Radio button atom for use in radio groups',
    figmaVariants: {
      Selected:  ['on', 'off'],
      Disabled: ['false', 'true'],
    },
  },

  {
    name: 'Switch',
    generatedPath: 'ui-generated/components/Switch.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['id', 'label', 'checked', 'onCheckedChange', 'disabled'],
    updatedAt: '2026-03-23',
    description: 'Toggle switch with on/off state and disabled variant',
    figmaVariants: {
      Checked:  ['on', 'off'],
      Disabled: ['false', 'true'],
    },
  },

  {
    name: 'Select',
    generatedPath: 'ui-generated/components/Select.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['id', 'name', 'label', 'options', 'value', 'onChange', 'placeholder', 'disabled', 'errorMessage'],
    updatedAt: '2026-03-23',
    description: 'Dropdown select with trigger, options list, and group support',
    figmaVariants: {
      State: ['default', 'open', 'disabled'],
    },
  },

  {
    name: 'Combobox',
    generatedPath: 'ui-generated/components/Combobox.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['options', 'value', 'onChange', 'placeholder', 'disabled'],
    updatedAt: '2026-03-23',
    description: 'Searchable combobox combining input filtering with dropdown selection',
  },

  {
    name: 'InputOTP',
    generatedPath: 'ui-generated/components/InputOTP.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['value', 'onChange', 'maxLength', 'disabled'],
    updatedAt: '2026-03-23',
    description: 'One-time password input with individual digit slots (Left / Middle / Right variants)',
    figmaNodeId: 'InputOTP COMPONENT_SET',
    figmaVariants: {
      Variant: ['Left', 'Middle', 'Right'],
    },
  },

  {
    name: 'Slider',
    generatedPath: 'ui-generated/components/Slider.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['value', 'onValueChange', 'min', 'max', 'step', 'disabled'],
    updatedAt: '2026-03-23',
    description: 'Range slider supporting single and range (dual-thumb) modes',
    figmaVariants: {
      Orientation: ['horizontal', 'vertical'],
    },
  },

  {
    name: 'Toggle',
    generatedPath: 'ui-generated/components/Toggle.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['pressed', 'onPressedChange', 'variant', 'size', 'disabled', 'aria-label'],
    updatedAt: '2026-03-23',
    description: 'Pressable toggle button (default and outline variants)',
    figmaNodeId: 'Toggle COMPONENT_SET',
    figmaVariants: {
      Variant: ['Default', 'Outline'],
      Size:    ['sm', 'default', 'lg'],
      Toggled: ['on', 'off'],
      Disabled: ['off', 'on'],
    },
  },

  {
    name: 'Calendar',
    generatedPath: 'ui-generated/components/Calendar.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['selected', 'onSelect', 'disabled', 'fromDate', 'toDate'],
    updatedAt: '2026-03-23',
    description: 'Month calendar grid with selectable dates, navigation, and disabled states',
  },

  {
    name: 'DatePicker',
    generatedPath: 'ui-generated/components/DatePicker.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['selected', 'onSelect', 'placeholder', 'disabled'],
    updatedAt: '2026-03-23',
    description: 'Date picker trigger that opens a Calendar in a Popover',
  },

  // ── Display Components ───────────────────────────────────────────────────────

  {
    name: 'Alert',
    generatedPath: 'ui-generated/components/Alert.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['title', 'description', 'variant', 'icon'],
    updatedAt: '2026-03-23',
    description: 'Inline alert banner (default and destructive variants)',
    figmaNodeId: 'Alert COMPONENT_SET',
    figmaVariants: {
      Variant: ['default', 'destructive'],
    },
  },

  {
    name: 'Badge',
    generatedPath: 'ui-generated/components/Badge.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['label', 'variant'],
    updatedAt: '2026-03-23',
    description: 'Small status label badge (default, secondary, destructive, outline)',
    figmaNodeId: 'Badge COMPONENT_SET',
    figmaVariants: {
      Variant: ['default', 'secondary', 'destructive', 'outline'],
    },
  },

  {
    name: 'Avatar',
    generatedPath: 'ui-generated/components/Avatar.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['src', 'alt', 'size'],
    updatedAt: '2026-03-23',
    description: 'User avatar with image support and initials fallback',
    figmaNodeId: 'Avatar COMPONENT_SET',
    figmaVariants: {
      Type: ['image', 'text'],
    },
  },

  {
    name: 'Skeleton',
    generatedPath: 'ui-generated/components/Skeleton.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['width', 'height', 'circle'],
    updatedAt: '2026-03-23',
    description: 'Animated loading placeholder block',
  },

  {
    name: 'Progress',
    generatedPath: 'ui-generated/components/Progress.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['value', 'label'],
    updatedAt: '2026-03-23',
    description: 'Horizontal progress bar with fill animation',
    figmaNodeId: 'Progress COMPONENT_SET',
    figmaVariants: {
      Progress: ['none', 'some', 'full'],
    },
  },

  {
    name: 'Separator',
    generatedPath: 'ui-generated/components/Separator.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['orientation', 'decorative'],
    updatedAt: '2026-03-23',
    description: 'Horizontal or vertical visual separator line',
    figmaNodeId: 'Separator COMPONENT_SET',
    figmaVariants: {
      Orientation: ['horizontal', 'vertical'],
    },
  },

  {
    name: 'Card',
    generatedPath: 'ui-generated/components/Card.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['title', 'description', 'children', 'footer'],
    updatedAt: '2026-03-23',
    description: 'Surface card with header (title + description), content slot, and footer',
  },

  {
    name: 'Sonner',
    generatedPath: 'ui-generated/components/Sonner.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['message', 'type', 'description', 'richColors'],
    updatedAt: '2026-03-23',
    description: 'Toast notification (Sonner) with types: default, success, info, warning, error, with-description; supports rich-colors mode',
    figmaNodeId: 'Sonner COMPONENT_SET',
    figmaVariants: {
      Type:       ['Default', 'Success', 'Info', 'Warning', 'Error', 'With Description'],
      RichColors: ['off', 'on'],
    },
  },

  // ── Overlay Components ───────────────────────────────────────────────────────

  {
    name: 'Dialog',
    generatedPath: 'ui-generated/components/Dialog.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['isOpen', 'onClose', 'title', 'description', 'children', 'closeOnBackdropClick'],
    updatedAt: '2026-03-23',
    description: 'Accessible modal dialog with backdrop, title, description, and action slots',
  },

  {
    name: 'AlertDialog',
    generatedPath: 'ui-generated/components/AlertDialog.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['isOpen', 'onClose', 'onConfirm', 'title', 'description'],
    updatedAt: '2026-03-23',
    description: 'Destructive confirmation dialog with cancel and confirm actions',
  },

  {
    name: 'Sheet',
    generatedPath: 'ui-generated/components/Sheet.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['isOpen', 'onClose', 'title', 'description', 'side', 'children'],
    updatedAt: '2026-03-23',
    description: 'Side panel that slides in from top / right / bottom / left',
  },

  {
    name: 'Drawer',
    generatedPath: 'ui-generated/components/Drawer.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['isOpen', 'onClose', 'title', 'description', 'children'],
    updatedAt: '2026-03-23',
    description: 'Bottom drawer with drag-handle and snap points',
  },

  {
    name: 'Popover',
    generatedPath: 'ui-generated/components/Popover.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['trigger', 'title', 'description', 'children', 'open', 'onOpenChange'],
    updatedAt: '2026-03-23',
    description: 'Floating popover anchored to a trigger element',
  },

  {
    name: 'HoverCard',
    generatedPath: 'ui-generated/components/HoverCard.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['trigger', 'title', 'description', 'children'],
    updatedAt: '2026-03-23',
    description: 'Popover-style card revealed on hover over a trigger',
  },

  {
    name: 'Tooltip',
    generatedPath: 'ui-generated/components/Tooltip.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['content', 'children'],
    updatedAt: '2026-03-23',
    description: 'Small floating tooltip shown on hover/focus of a trigger',
  },

  {
    name: 'DropdownMenu',
    generatedPath: 'ui-generated/components/DropdownMenu.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['trigger', 'items', 'open', 'onOpenChange'],
    updatedAt: '2026-03-23',
    description: 'Dropdown menu with keyboard navigation, groups, separators, and checkable items',
  },

  {
    name: 'ContextMenu',
    generatedPath: 'ui-generated/components/ContextMenu.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['children', 'items'],
    updatedAt: '2026-03-23',
    description: 'Right-click context menu wrapping any child element',
  },

  // ── Navigation Components ────────────────────────────────────────────────────

  {
    name: 'Accordion',
    generatedPath: 'ui-generated/components/Accordion.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['items', 'multiple', 'openItems', 'onOpenChange'],
    updatedAt: '2026-03-23',
    description: 'Collapsible accordion with open/closed/hover states',
    figmaNodeId: '2643:1487',
    figmaVariants: {
      State: ['closed', 'hover', 'open'],
    },
  },

  {
    name: 'Tabs',
    generatedPath: 'ui-generated/components/Tabs.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['tabs', 'activeKey', 'onTabChange'],
    updatedAt: '2026-03-23',
    description: 'Tabbed navigation with active indicator and panel content',
    figmaVariants: {
      State: ['default', 'hover', 'current', 'disabled'],
    },
  },

  {
    name: 'Breadcrumb',
    generatedPath: 'ui-generated/components/Breadcrumb.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['items'],
    updatedAt: '2026-03-23',
    description: 'Breadcrumb trail with separator, ellipsis, and current-page states',
    figmaVariants: {
      State: ['default', 'page', 'ellipsis', 'separator'],
    },
  },

  {
    name: 'Pagination',
    generatedPath: 'ui-generated/components/Pagination.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['currentPage', 'totalPages', 'onPageChange', 'siblingCount'],
    updatedAt: '2026-03-23',
    description: 'Page navigation with previous/next, numbered links, and ellipsis',
    figmaVariants: {
      State:       ['default', 'page', 'ellipsis', 'separator'],
      Interaction: ['default', 'hover'],
    },
  },

  {
    name: 'Menubar',
    generatedPath: 'ui-generated/components/Menubar.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['items'],
    updatedAt: '2026-03-23',
    description: 'Horizontal application menubar with dropdown menus per trigger',
  },

  // ── Layout / Data Components ─────────────────────────────────────────────────

  {
    name: 'DataTable',
    generatedPath: 'ui-generated/components/DataTable.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['columns', 'data', 'isLoading', 'emptyMessage'],
    updatedAt: '2026-03-23',
    description: 'Sortable data table with header, rows, and footer — includes Table, Header Cell, Cell, and Footer views',
    figmaVariants: {
      View: ['Header Cell', 'Table Cell', 'Table Cell - Last', 'Table Footer'],
    },
  },

  {
    name: 'Scrollbar',
    generatedPath: 'ui-generated/components/Scrollbar.generated.tsx',
    containerPath: null,
    status: 'needs-container',
    contractProps: ['orientation', 'children'],
    updatedAt: '2026-03-23',
    description: 'Custom-styled scrollable container with hidden-until-hover scrollbar',
    figmaVariants: {
      State: ['Scroll Down', 'Scroll Up'],
    },
  },

];

// ─── Manifest Helpers ─────────────────────────────────────────────────────────

/**
 * Returns all components that still need a developer container to be created.
 */
export function getNeedsContainer(): ManifestEntry[] {
  return componentManifest.filter((c) => c.status === 'needs-container');
}

/**
 * Returns all fully integrated components.
 */
export function getIntegrated(): ManifestEntry[] {
  return componentManifest.filter((c) => c.status === 'integrated');
}

/**
 * Looks up a component entry by its display name.
 * Returns undefined if not found.
 */
export function findComponent(name: string): ManifestEntry | undefined {
  return componentManifest.find((c) => c.name === name);
}

/**
 * Returns a summary of the manifest (total, needs-container, integrated, deprecated).
 */
export function getManifestSummary() {
  return {
    total:          componentManifest.length,
    needsContainer: componentManifest.filter((c) => c.status === 'needs-container').length,
    integrated:     componentManifest.filter((c) => c.status === 'integrated').length,
    deprecated:     componentManifest.filter((c) => c.status === 'deprecated').length,
  };
}
