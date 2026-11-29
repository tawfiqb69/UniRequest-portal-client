import Image from "next/image";
import {
  Award,
  BadgeCheck,
  CalendarCheck,
  FileCheck,
  FileText,
  FlaskConical,
  FolderOpen,
  GraduationCap,
  Mail,
  ScrollText,
} from "lucide-react";

// Icon names the admin can type in the category form.
// Anything else shows the default folder icon.
const ICONS = {
  Award,
  BadgeCheck,
  CalendarCheck,
  FileCheck,
  FileText,
  FlaskConical,
  FolderOpen,
  GraduationCap,
  Mail,
  ScrollText,
  IdCard: BadgeCheck,
};

// Shows an image (if icon is a link) or a named icon, inside a rounded tile.
// Same tile size everywhere keeps all cards equal.
export default function CategoryIcon({ icon, name, size = "md" }) {
  const box = size === "lg" ? "size-14" : "size-11";
  const iconSize = size === "lg" ? "size-7" : "size-5";
  const isImage = typeof icon === "string" && /^https?:\/\//i.test(icon);

  if (isImage) {
    return (
      <Image
        src={icon}
        alt={`${name} icon`}
        width={56}
        height={56}
        unoptimized
        className={`${box} rounded-xl object-cover`}
      />
    );
  }

  const Icon = ICONS[icon] ?? FolderOpen;
  return (
    <div
      className={`${box} flex items-center justify-center rounded-xl bg-primary/10 text-primary`}
    >
      <Icon className={iconSize} aria-hidden="true" />
    </div>
  );
}