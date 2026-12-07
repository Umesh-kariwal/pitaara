import { RentalsManagerClient } from "@/components/admin/RentalsManagerClient";
import { getRentalItems } from "@/lib/services/boutique.service";

export default async function AdminRentalsPage() {
  const rentals = await getRentalItems();
  return <RentalsManagerClient initialRentals={rentals} />;
}
