"use client";
import dynamic from "next/dynamic";

// next/dynamic with ssr: false is only allowed in Client Components (Next 15+), so the home page
// (a Server Component) renders this wrapper instead of importing Suusss directly.
const Suusss = dynamic(() => import("./Suusss"), { ssr: false });

export default Suusss;
