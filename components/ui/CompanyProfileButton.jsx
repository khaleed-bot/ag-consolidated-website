import { Download } from "lucide-react";
import { business } from "../../data/contact";

// Hidden until companyProfilePdf is set in data/contact.js. For dark backgrounds.
export default function CompanyProfileButton({ className = "" }) {
  if (!business.companyProfilePdf) return null;
  return (
    <a
      href={business.companyProfilePdf}
      download
      className={`inline-flex items-center gap-3 rounded-full border border-bone/30 px-7 py-4 text-sm font-semibold text-bone transition hover:border-lime hover:bg-lime hover:text-forest-deep ${className}`}
    >
      Download our company profile <Download className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
