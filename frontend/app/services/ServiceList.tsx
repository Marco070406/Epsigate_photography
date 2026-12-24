"use client";

import Photo from "../components/Photo";
import Link from "next/link";
import { imageProps } from "@/lib/api";
import { DEFAULT_SERVICES } from "@/lib/site-data";
import { useApiData } from "@/lib/useApiData";

export default function ServiceList() {
  const services = useApiData("/services", DEFAULT_SERVICES);

  return (
    <div className="container">
      {services.map((service, index) => (
        <article key={service.id} id={service.id} className="service-sheet">
          <div className="service-sheet-photo">
            <Photo
              {...imageProps(service.image, "/danse-rouge.jpg")}
              alt={service.title}
              fill
              sizes="(max-width: 900px) 92vw, 42vw"
              priority={index === 0}
            />
          </div>
          <div className="service-sheet-text">
            <h2>{service.title}</h2>
            {service.description && (
              <p className="service-sheet-description">{service.description}</p>
            )}
            {service.advantages?.length > 0 && (
              <ul className="service-sheet-list">
                {service.advantages.map((advantage) => (
                  <li key={advantage}>{advantage}</li>
                ))}
              </ul>
            )}
            <div className="service-sheet-foot">
              <p className="service-sheet-price">{service.price}</p>
              <Link
                href={`/contact?service=${encodeURIComponent(service.id)}`}
                className="btn btn-primary"
                aria-label={`Réserver : ${service.title}`}
              >
                Réserver
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
