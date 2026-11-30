import { redirect } from "next/navigation";

export default function LanderPage({ searchParams }) {
  const oref = searchParams?.oref;
  const refValue = Array.isArray(oref) ? oref[0] : oref;

  redirect(refValue ? `/home?oref=${encodeURIComponent(refValue)}` : "/home");
}
