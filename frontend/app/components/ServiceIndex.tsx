"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { imageProps } from "@/lib/api";
import { DEFAULT_SERVICES } from "@/lib/site-data";
import { useApiData } from "@/lib/useApiData";

/** Services and prices as a list; the photo beside it follows the pointed row. */
export default function ServiceIndex() {
  const services = useApiData("/services", DEFAULT_SERVICES);
  const [active, setActive] = useState(0);

  return (
    <div className="service-index">
      <ul className="service-index-list">
        {services.map((service, index) => (
          <li key={service.id}>
            <Link
              href={`/services#${service.id}`}
              className={`service-row${index === active ? " is-active" : ""}`}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span className="service-row-title">{service.title}</span>
              <span className="service-row-price">{service.price}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="service-index-photo" aria-hidden="true">
        {services.map((service, index) => (
          <Image
            key={service.id}
            {...imageProps(service.image, "/hero-studio.jpg")}
            alt=""
            fill
            sizes="(max-width: 900px) 1px, 36vw"
            className={index === active ? "is-active" : ""}
          />
        ))}
      </div>
    </div>
  );
}
