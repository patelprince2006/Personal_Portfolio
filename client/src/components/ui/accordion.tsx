

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "../../lib/utils"

type AccordionType = "single" | "multiple"

type AccordionContextValue = {
  type: AccordionType
  value: string | string[]
  toggle: (value: string) => void
}

type AccordionItemContextValue = {
  value: string
  open: boolean
  triggerId: string
  contentId: string
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null)
const AccordionItemContext = React.createContext<AccordionItemContextValue | null>(null)

function useAccordionContext() {
  const context = React.useContext(AccordionContext)
  if (!context) throw new Error("Accordion components must be used inside Accordion")
  return context
}

function useAccordionItemContext() {
  const context = React.useContext(AccordionItemContext)
  if (!context) throw new Error("AccordionTrigger and AccordionContent must be used inside AccordionItem")
  return context
}

type AccordionProps = Omit<React.ComponentPropsWithoutRef<"div">, "defaultValue"> & {
  type?: AccordionType
  value?: string | string[]
  defaultValue?: string | string[]
  collapsible?: boolean
  onValueChange?: (value: string | string[]) => void
}

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ type = "single", value, defaultValue, collapsible = false, onValueChange, ...props }, ref) => {
    const [internalValue, setInternalValue] = React.useState<string | string[]>(
      defaultValue ?? (type === "single" ? "" : [])
    )
    const currentValue = value ?? internalValue
    const toggle = (itemValue: string) => {
      const nextValue =
        type === "multiple"
          ? (currentValue as string[]).includes(itemValue)
            ? (currentValue as string[]).filter((item) => item !== itemValue)
            : [...(currentValue as string[]), itemValue]
          : currentValue === itemValue
            ? collapsible
              ? ""
              : currentValue
            : itemValue

      if (value === undefined) setInternalValue(nextValue)
      onValueChange?.(nextValue)
    }

    return (
      <AccordionContext.Provider value={{ type, value: currentValue, toggle }}>
        <div ref={ref} {...props} />
      </AccordionContext.Provider>
    )
  }
)
Accordion.displayName = "Accordion"

const AccordionItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div"> & { value: string }
>(({ className, value, ...props }, ref) => {
  const accordion = useAccordionContext()
  const id = React.useId()
  const open =
    accordion.type === "multiple"
      ? (accordion.value as string[]).includes(value)
      : accordion.value === value

  return (
    <AccordionItemContext.Provider
      value={{ value, open, triggerId: `${id}-trigger`, contentId: `${id}-content` }}
    >
      <div
        ref={ref}
        className={cn("border-b", className)}
        data-state={open ? "open" : "closed"}
        {...props}
      />
    </AccordionItemContext.Provider>
  )
})
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<"button">
>(({ className, children, onClick, ...props }, ref) => {
  const accordion = useAccordionContext()
  const item = useAccordionItemContext()

  return (
    <div className="flex">
      <button
        ref={ref}
        type="button"
        id={item.triggerId}
        aria-controls={item.contentId}
        aria-expanded={item.open}
        data-state={item.open ? "open" : "closed"}
        className={cn(
          "flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180",
          className
        )}
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) accordion.toggle(item.value)
        }}
        {...props}
      >
        {children}
        <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" />
      </button>
    </div>
  )
})
AccordionTrigger.displayName = "AccordionTrigger"

const AccordionContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div">
>(({ className, children, ...props }, ref) => {
  const item = useAccordionItemContext()

  return (
    <div
      ref={ref}
      id={item.contentId}
      role="region"
      aria-labelledby={item.triggerId}
      data-state={item.open ? "open" : "closed"}
      hidden={!item.open}
      className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div className={cn("pb-4 pt-0", className)}>{children}</div>
    </div>
  )
})
AccordionContent.displayName = "AccordionContent"

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
