import Photo from "../components/Photo";
import Link from "next/link";
import { imageProps } from "@/lib/api";
import { siteServices } from "@/lib/server/site-content";

export default async function ServiceList() {
  const services = await siteServices();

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
