import { Badge } from "@/components/ui/badge";

type SectionLabelProps = {
  children: string;
  className?: string;
};

/** Section marker built on the VibeFarsi Badge. */
export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <Badge variant="brand" className={className}>
      <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-accent" />
      {children}
    </Badge>
  );
}
