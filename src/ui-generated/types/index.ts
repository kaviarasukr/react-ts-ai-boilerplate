/**
 * src/ui-generated/types/index.ts
 * Shared TypeScript interfaces (the contract) between AI-generated components
 * and developer container components. These are the prop contracts.
 *
 * Source: Figma — design-System-shadcn (node 605-1271)
 * Extracted: 2026-03-23
 *
 * ⚠️ DO NOT extend types here — extend in src/app/types/ instead.
 * ⚠️ This file is AI-OWNED and may be regenerated.
 */

// ─── Common Utility Types ────────────────────────────────────────────────────

/** Base props accepted by every generated component */
export interface BaseGeneratedProps {
  /** Optional additional CSS class names for style overrides */
  className?: string;
  /** Optional inline style overrides — prefer CSS vars over inline styles */
  style?: React.CSSProperties;
  /** Optional test identifier for automated testing */
  'data-testid'?: string;
}

// ─── Async State Types ───────────────────────────────────────────────────────

/** Represents the loading/error state of an async operation */
export interface AsyncState<T> {
  /** The resolved data, or null while loading/on error */
  data: T | null;
  /** Whether the async operation is in progress */
  isLoading: boolean;
  /** Error message if the operation failed, otherwise null */
  error: string | null;
}

// ─── Theme Types ─────────────────────────────────────────────────────────────

/** Supported color scheme modes */
export enum ThemeMode {
  Light = 'light',
  Dark = 'dark',
  System = 'system',
}

/** Theme context shape passed to components that need it */
export interface ThemeContextProps {
  /** Current active theme mode */
  mode: ThemeMode;
  /** Toggle between light and dark */
  toggle: () => void;
  /** Explicitly set a theme mode */
  setMode: (mode: ThemeMode) => void;
}

// ─── Button Types ─────────────────────────────────────────────────────────────

/**
 * Visual style variants for buttons.
 * Figma source: Button COMPONENT_SET — Variant property
 */
export enum ButtonVariant {
  Default     = 'default',
  Secondary   = 'secondary',
  Destructive = 'destructive',
  Outline     = 'outline',
  Ghost       = 'ghost',
  Link        = 'link',
}

/** Size variants shared across interactive components */
export enum ComponentSize {
  Small   = 'sm',
  Default = 'default',
  Large   = 'lg',
  Icon    = 'icon',
}

/** Props for the Button generated component */
export interface ButtonGeneratedProps extends BaseGeneratedProps {
  /** Button label text */
  label: string;
  /** Click handler */
  onClick?: () => void;
  /** Visual variant */
  variant?: ButtonVariant;
  /** Size */
  size?: ComponentSize;
  /** Disabled state */
  disabled?: boolean;
  /** Whether the button is in a loading state */
  isLoading?: boolean;
  /** Leading icon name from lucide-react */
  icon?: string;
}

// ─── Badge Types ──────────────────────────────────────────────────────────────

/**
 * Visual style variants for badges.
 * Figma source: Badge COMPONENT_SET — Variant property
 */
export enum BadgeVariant {
  Default     = 'default',
  Secondary   = 'secondary',
  Destructive = 'destructive',
  Outline     = 'outline',
}

/** Props for the Badge generated component */
export interface BadgeGeneratedProps extends BaseGeneratedProps {
  /** Badge label */
  label: string;
  /** Visual variant */
  variant?: BadgeVariant;
}

// ─── Alert Types ──────────────────────────────────────────────────────────────

/**
 * Visual style variants for alerts.
 * Figma source: Alert COMPONENT_SET — Variant property
 */
export enum AlertVariant {
  Default     = 'default',
  Destructive = 'destructive',
}

/** Props for the Alert generated component */
export interface AlertGeneratedProps extends BaseGeneratedProps {
  /** Alert title */
  title: string;
  /** Alert body description */
  description?: string;
  /** Visual variant */
  variant?: AlertVariant;
  /** Icon name from lucide-react */
  icon?: string;
}

// ─── Avatar Types ─────────────────────────────────────────────────────────────

/** Props for the Avatar generated component */
export interface AvatarGeneratedProps extends BaseGeneratedProps {
  /** Image source URL */
  src?: string;
  /** Alt text / fallback initials */
  alt: string;
  /** Size of the avatar */
  size?: ComponentSize;
}

// ─── Form Types ───────────────────────────────────────────────────────────────

/** Common props for all form input components */
export interface BaseInputProps extends BaseGeneratedProps {
  /** Unique identifier for the input */
  id: string;
  /** Input name attribute */
  name: string;
  /** Label text displayed above the input */
  label: string;
  /** Placeholder text */
  placeholder?: string;
  /** Whether the field is required */
  required?: boolean;
  /** Whether the input is disabled */
  disabled?: boolean;
  /** Inline error message shown below the input */
  errorMessage?: string;
  /** Helper/hint text shown below the input */
  helperText?: string;
}

/** Props for the Input generated component */
export interface InputGeneratedProps extends BaseInputProps {
  /** Current value */
  value: string;
  /** Change handler */
  onChange: (value: string) => void;
  /** Input type (text, email, password, etc.) */
  type?: React.HTMLInputTypeAttribute;
  /** Input state from Figma (default | filled) */
  inputState?: 'default' | 'filled';
}

/** Props for the Textarea generated component */
export interface TextareaGeneratedProps extends BaseInputProps {
  /** Current value */
  value: string;
  /** Change handler */
  onChange: (value: string) => void;
  /** Number of visible rows */
  rows?: number;
}

/** Props for the Checkbox generated component */
export interface CheckboxGeneratedProps extends BaseGeneratedProps {
  /** Checkbox id */
  id: string;
  /** Label text */
  label: string;
  /** Checked state */
  checked: boolean;
  /** Change handler */
  onCheckedChange: (checked: boolean) => void;
  /** Disabled state */
  disabled?: boolean;
  /** Helper text below checkbox */
  helperText?: string;
}

/** Props for the Radio generated component */
export interface RadioGeneratedProps extends BaseGeneratedProps {
  /** Radio id */
  id: string;
  /** Label text */
  label: string;
  /** Current selected value */
  value: string;
  /** This option's value */
  optionValue: string;
  /** Change handler */
  onChange: (value: string) => void;
  /** Disabled state */
  disabled?: boolean;
}

/** Props for the Switch generated component */
export interface SwitchGeneratedProps extends BaseGeneratedProps {
  /** Switch id */
  id: string;
  /** Label text */
  label: string;
  /** Checked/on state */
  checked: boolean;
  /** Change handler */
  onCheckedChange: (checked: boolean) => void;
  /** Disabled state */
  disabled?: boolean;
}

/** A single select option */
export interface SelectOption {
  /** Option value */
  value: string;
  /** Display label */
  label: string;
  /** Whether this option is disabled */
  disabled?: boolean;
}

/** Props for the Select generated component */
export interface SelectGeneratedProps extends BaseInputProps {
  /** List of options */
  options: SelectOption[];
  /** Current selected value */
  value: string;
  /** Change handler */
  onChange: (value: string) => void;
  /** Placeholder shown when no value is selected */
  placeholder?: string;
}

// ─── Accordion Types ──────────────────────────────────────────────────────────

/**
 * Accordion item state.
 * Figma source: Accordion COMPONENT_SET — State property
 */
export enum AccordionState {
  Closed = 'closed',
  Open   = 'open',
  Hover  = 'hover',
}

/** A single accordion item */
export interface AccordionItem {
  /** Unique key */
  key: string;
  /** Trigger label */
  title: string;
  /** Panel body content */
  content: React.ReactNode;
  /** Whether this item is disabled */
  disabled?: boolean;
}

/** Props for the Accordion generated component */
export interface AccordionGeneratedProps extends BaseGeneratedProps {
  /** List of accordion items */
  items: AccordionItem[];
  /** Allow multiple items open at once */
  multiple?: boolean;
  /** Controlled open item keys */
  openItems?: string[];
  /** Change handler */
  onOpenChange?: (openItems: string[]) => void;
}

// ─── Navigation Types ─────────────────────────────────────────────────────────

/** A single navigation link item */
export interface NavItem {
  /** Unique key for this item */
  key: string;
  /** Display label */
  label: string;
  /** Route path */
  href: string;
  /** Optional icon name from lucide-react */
  icon?: string;
  /** Whether this item is currently active */
  isActive?: boolean;
  /** Nested child items for dropdown nav */
  children?: NavItem[];
}

/** A single breadcrumb item */
export interface BreadcrumbItem {
  /** Display label */
  label: string;
  /** Route path (omit for current/last item) */
  href?: string;
  /** Whether this is the current page */
  isCurrent?: boolean;
}

// ─── Progress Types ───────────────────────────────────────────────────────────

/**
 * Progress states.
 * Figma source: Progress COMPONENT_SET — Progress property
 */
export enum ProgressState {
  None = 'none',
  Some = 'some',
  Full = 'full',
}

/** Props for the Progress generated component */
export interface ProgressGeneratedProps extends BaseGeneratedProps {
  /** Current value (0–100) */
  value: number;
  /** Optional accessible label */
  label?: string;
}

// ─── Slider Types ─────────────────────────────────────────────────────────────

/** Props for the Slider generated component */
export interface SliderGeneratedProps extends BaseGeneratedProps {
  /** Current value */
  value: number[];
  /** Change handler */
  onValueChange: (value: number[]) => void;
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Step size */
  step?: number;
  /** Disabled state */
  disabled?: boolean;
}

// ─── Toggle Types ─────────────────────────────────────────────────────────────

/**
 * Toggle variants.
 * Figma source: Toggle COMPONENT_SET — Variant/Size properties
 */
export enum ToggleVariant {
  Default = 'default',
  Outline = 'outline',
}

/** Props for the Toggle generated component */
export interface ToggleGeneratedProps extends BaseGeneratedProps {
  /** Toggle on/off state */
  pressed: boolean;
  /** Change handler */
  onPressedChange: (pressed: boolean) => void;
  /** Visual variant */
  variant?: ToggleVariant;
  /** Size */
  size?: ComponentSize;
  /** Disabled state */
  disabled?: boolean;
  /** Accessible label */
  'aria-label': string;
}

// ─── Tabs Types ───────────────────────────────────────────────────────────────

/** A single tab item */
export interface TabItem {
  /** Unique key */
  key: string;
  /** Display label */
  label: string;
  /** Tab panel content */
  content: React.ReactNode;
  /** Whether this tab is disabled */
  disabled?: boolean;
}

/** Props for the Tabs generated component */
export interface TabsGeneratedProps extends BaseGeneratedProps {
  /** List of tabs */
  tabs: TabItem[];
  /** Currently active tab key */
  activeKey?: string;
  /** Change handler */
  onTabChange?: (key: string) => void;
}

// ─── Table / List Types ───────────────────────────────────────────────────────

/** Column definition for data table components */
export interface TableColumn<T> {
  /** Unique column key */
  key: keyof T | string;
  /** Display header label */
  header: string;
  /** Optional custom render function */
  render?: (value: unknown, row: T) => React.ReactNode;
  /** Whether this column is sortable */
  sortable?: boolean;
  /** Optional fixed width */
  width?: string;
}

// ─── Toast / Notification Types ───────────────────────────────────────────────

/** Severity levels for notifications and alerts */
export enum AlertSeverity {
  Info    = 'info',
  Success = 'success',
  Warning = 'warning',
  Error   = 'error',
}

/**
 * Sonner toast types.
 * Figma source: Sonner COMPONENT_SET — Type property
 */
export enum SonnerType {
  Default        = 'default',
  Success        = 'success',
  Info           = 'info',
  Warning        = 'warning',
  Error          = 'error',
  WithDescription = 'with-description',
}

/** A single toast notification */
export interface ToastNotification {
  /** Unique identifier */
  id: string;
  /** Toast message */
  message: string;
  /** Severity level */
  severity: AlertSeverity;
  /** Optional title */
  title?: string;
  /** Auto-dismiss duration in milliseconds (0 = no auto-dismiss) */
  duration?: number;
}

// ─── Modal / Overlay Types ────────────────────────────────────────────────────

/** Common props for modal/dialog components */
export interface BaseModalProps extends BaseGeneratedProps {
  /** Whether the modal is currently open */
  isOpen: boolean;
  /** Called when the modal requests to be closed */
  onClose: () => void;
  /** Modal title shown in the header */
  title?: string;
  /** Whether clicking the backdrop closes the modal */
  closeOnBackdropClick?: boolean;
}

/** Props for the Sheet (side panel) generated component */
export interface SheetGeneratedProps extends BaseModalProps {
  /** Which side the sheet slides in from */
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Sheet description */
  description?: string;
}

/** Props for the Drawer generated component */
export interface DrawerGeneratedProps extends BaseModalProps {
  /** Drawer description */
  description?: string;
}

// ─── Pagination Types ─────────────────────────────────────────────────────────

/** Pagination state and controls */
export interface PaginationProps extends BaseGeneratedProps {
  /** Current page number (1-indexed) */
  currentPage: number;
  /** Total number of pages */
  totalPages: number;
  /** Called when user navigates to a page */
  onPageChange: (page: number) => void;
  /** Number of page buttons to show around current page */
  siblingCount?: number;
}

// ─── Skeleton Types ───────────────────────────────────────────────────────────

/** Props for the Skeleton loading placeholder component */
export interface SkeletonGeneratedProps extends BaseGeneratedProps {
  /** Width of the skeleton block (CSS value) */
  width?: string;
  /** Height of the skeleton block (CSS value) */
  height?: string;
  /** Whether to render as a circle (e.g. avatar placeholder) */
  circle?: boolean;
}

// ─── Separator Types ──────────────────────────────────────────────────────────

/** Props for the Separator generated component */
export interface SeparatorGeneratedProps extends BaseGeneratedProps {
  /** Orientation of the separator */
  orientation?: 'horizontal' | 'vertical';
  /** Whether the separator is decorative (aria) */
  decorative?: boolean;
}

// ─── Calendar / Date Picker Types ─────────────────────────────────────────────

/** Props for the Calendar generated component */
export interface CalendarGeneratedProps extends BaseGeneratedProps {
  /** Currently selected date */
  selected?: Date;
  /** Change handler */
  onSelect?: (date: Date | undefined) => void;
  /** Disabled days (dates or day-of-week) */
  disabled?: Date[];
  /** Earliest selectable date */
  fromDate?: Date;
  /** Latest selectable date */
  toDate?: Date;
}

// ─── Command / Combobox Types ─────────────────────────────────────────────────

/** A single command/combobox option */
export interface CommandOption {
  /** Option value */
  value: string;
  /** Display label */
  label: string;
  /** Optional group/section label */
  group?: string;
  /** Optional icon name from lucide-react */
  icon?: string;
}

/** Props for the Combobox generated component */
export interface ComboboxGeneratedProps extends BaseGeneratedProps {
  /** List of options */
  options: CommandOption[];
  /** Current selected value */
  value?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Placeholder text when empty */
  placeholder?: string;
  /** Disabled state */
  disabled?: boolean;
}

// ─── Input OTP Types ──────────────────────────────────────────────────────────

/** Props for the InputOTP generated component */
export interface InputOTPGeneratedProps extends BaseGeneratedProps {
  /** Current OTP value */
  value: string;
  /** Change handler */
  onChange: (value: string) => void;
  /** Number of OTP digits */
  maxLength?: number;
  /** Disabled state */
  disabled?: boolean;
}
