import { useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { NAV_ITEMS, SITE_META } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const activeId = useActiveSection(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      id="top"
      className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md transition-colors"
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1160px] items-center justify-between gap-5 px-6">
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={cn(
                      "relative py-1.5 text-sm font-medium transition-colors hover:text-brand-navy",
                      isActive
                        ? "text-brand-navy after:w-full"
                        : "text-muted-foreground after:w-0",
                      "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary after:transition-all after:duration-200 hover:after:w-full",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="icon-lg"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title="Toggle color theme"
            className="bg-card text-brand-navy hover:border-primary hover:text-primary"
          >
            {theme === "dark" ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )}
          </Button>

          <a
            href="#contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "hidden border-primary text-primary hover:bg-primary hover:text-primary-foreground md:inline-flex",
            )}
          >
            Contact
          </a>

          {/* Mobile Sheet Drawer */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="icon-lg"
                  className="bg-card md:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader className="border-b border-border pb-4">
                <SheetTitle className="font-mono text-xs tracking-wider text-primary">
                  {SITE_META.brandName}
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col gap-1 px-4"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "mt-4 w-full",
                  )}
                >
                  Get In Touch
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
