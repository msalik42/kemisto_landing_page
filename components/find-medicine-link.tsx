"use client";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "./language";

export default function FindMedicineLink() {
  const { hindi } = useContext(LanguageContext);
  return (
    <div className="shop-customer-search">
      <Link
        href="/search"
        scroll={false}
        id="find-medicine"
        className="button secondary find-medicine-link"
      >
        <MapPin size={18} aria-hidden="true" />
        {hindi ? "अपने पास मेडिकल स्टोर खोजें" : "Find a medical store near me"}
      </Link>
    </div>
  );
}
