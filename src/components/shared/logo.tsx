"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { SITE_LOGO_PATH } from "@/constants/seo";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label="Avenue Constructions Limited Logo"
      className="group inline-flex w-fit items-center rounded-full mix-blend-multiply focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-graphite-ink"
    >
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
        className="relative h-11 md:h-12 w-auto shrink-0 flex items-center"
      >
        <Image
          src={SITE_LOGO_PATH}
          alt="Avenue Constructions Limited"
          width={1024}
          height={1024}
          priority
          sizes="(max-width: 768px) 44px, 48px"
          className="h-full w-auto object-contain transition-opacity duration-300 group-hover:opacity-90"
        />
      </motion.div>
    </Link>
  );
}
