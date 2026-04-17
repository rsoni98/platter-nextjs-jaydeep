import { servicesMetadata as metadata } from "../lib/constants";
import ServicesClient from "./ServicesClient";

export { metadata };

export default function Services() {
  return <ServicesClient />;
}
