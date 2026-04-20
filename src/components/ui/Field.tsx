import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type FieldType = "text" | "email" | "textarea";

interface BaseFieldProps {
  /** Input type. "textarea" renders a <textarea>. */
  type?: FieldType;
  label?: string;
  placeholder?: string;
  error?: string;
  className?: string;
}

type InputFieldProps = BaseFieldProps & {
  type?: "text" | "email";
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

type TextareaFieldProps = BaseFieldProps & {
  type: "textarea";
} & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "type">;

export type FieldProps = InputFieldProps | TextareaFieldProps;

const fieldBase = [
  "w-full bg-transparent font-normal text-[16px] leading-[20px] tracking-[-0.02em]",
  "text-[var(--form-text)] placeholder:text-[var(--form-placeholder)]",
  "border border-[var(--form-border)] outline-none",
  "transition-colors duration-150",
  "focus:border-[var(--form-border-focus)]",
].join(" ");

/**
 * Ascendum Field
 *
 * Text input and textarea with Barlow 16px, sharp corners (radius 4px).
 *
 * Figma: Components → Field
 * Variants: Type=Text|Email|Textarea
 */
export const Field = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  FieldProps
>((props, ref) => {
  const { type = "text", label, placeholder, error, className, ...rest } = props;

  const style = {
    borderRadius: "var(--field-radius)",
    padding: "var(--field-padding-v) var(--field-padding-h)",
  };

  const inputClass = cn(fieldBase, error && "border-red-500", className);

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-[14px] font-bold leading-[1.3] tracking-[-0.02em] text-[var(--text)]">
          {label}
        </label>
      )}
      {type === "textarea" ? (
        <textarea
          ref={ref as React.Ref<HTMLTextAreaElement>}
          placeholder={placeholder}
          className={inputClass}
          style={{ ...style, resize: "vertical", minHeight: 96 }}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          ref={ref as React.Ref<HTMLInputElement>}
          type={type}
          placeholder={placeholder}
          className={inputClass}
          style={style}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {error && (
        <p className="text-[14px] text-red-500 leading-[1.3]">{error}</p>
      )}
    </div>
  );
});

Field.displayName = "Field";
