import type { MetadataRoute } from 'next';
import { site } from '@/lib/content';
import { siteUrl } from '@/lib/siteUrl';

export default function sitemap(): MetadataRoute.Sitemap {
  return site.abas.map(({ href }) => ({ url: new URL(href, siteUrl()).href }));
}
