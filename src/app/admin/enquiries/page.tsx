import { EnquiriesClient } from "@/components/admin/EnquiriesClient";
import { getEnquiries } from "@/lib/services/boutique.service";

export default async function AdminEnquiriesPage() {
  const enquiries = await getEnquiries();
  return <EnquiriesClient initialEnquiries={enquiries} />;
}
