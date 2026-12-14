import { createElement } from "react";
import { toast } from "sonner";
import {
  CircleCheckIcon,
  InfoIcon,
  OctagonXIcon,
} from "lucide-react";

const styles = {
  success: {
    icon: CircleCheckIcon,
    toastClassName: "border-primary/30 bg-card text-foreground shadow-md",
    iconClassName: "text-primary",
  },
  error: {
    icon: OctagonXIcon,
    toastClassName: "border-destructive/40 bg-card text-foreground shadow-md",
    iconClassName: "text-destructive",
  },
  info: {
    icon: InfoIcon,
    toastClassName: "border-primary/30 bg-card text-foreground shadow-md",
    iconClassName: "text-primary",
  },
};

export function showToast(type, message, options = {}) {
  const style = styles[type] ?? styles.info;
  const icon = createElement(style.icon, {
    className: `size-4 shrink-0 ${style.iconClassName}`,
  });
  const toastOptions = {
    icon,
    classNames: {
      toast: style.toastClassName,
      title: "text-sm font-medium leading-snug",
    },
    ...options,
  };

  if (type === "error") return toast.error(message, toastOptions);
  if (type === "success") return toast.success(message, toastOptions);
  return toast.info(message, toastOptions);
}
