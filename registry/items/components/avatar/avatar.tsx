export type AvatarProps = {
  title?: string;
  description?: string;
};

export function Avatar({
  title = "avatar",
  description = "the avatar ui component provides responsive avatar colleges",
}: AvatarProps) {
  return (
    <div className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
      <h3 className="font-medium">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
