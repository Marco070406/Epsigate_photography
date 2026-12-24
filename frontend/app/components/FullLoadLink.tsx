import type { ComponentProps } from "react";

/**
 * Link between the site and its admin. next/link would keep the pages already
 * loaded in the tab, without the changes made in the admin.
 */
export default function FullLoadLink(props: ComponentProps<"a"> & { href: string }) {
  return <a {...props} />;
}
