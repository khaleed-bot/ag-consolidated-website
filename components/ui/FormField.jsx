export default function FormField({ as: Component = "input", className = "", ...props }) {
  return <Component className={`form-field ${className}`} {...props} />;
}
