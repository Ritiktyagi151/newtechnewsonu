# Legacy WordPress migration

The source inputs are the server archive `_public_html.zip` and the WordPress export `u698971952_gry3T.sql`, in the directory above this frontend. The ZIP includes uploaded media, a published HTML sitemap and cached rendered pages. The SQL includes post content, Elementor data, media references, taxonomy relationships and Yoast fields.

To regenerate the frontend data and copy referenced media, run the following from the parent directory.

```powershell
python frontend-newtech-new/scripts/migrate_legacy_site.py
```

The importer resolves links by published path, copies referenced public media to its original path, and builds `data/legacyPublic.json`, a smaller `data/legacyCards.json` for listings, and the HTML and XML sitemaps. It restores the archived RSS feed and llms.txt. It uses SQL permalinks, published sitemap paths, recorded old slugs, and known destinations for older internal links. Two tank products have a sitemap path that differs from the SQL permalink. Both paths render the same product, with the original canonical retained. If a historic alias conflicts with a published path, the published record takes priority.

The source contains a page and a blog post with the same aluminium-water-tank permalink. The original public URL resolves to the page. The post is present in the blog collection and is also reachable through the frontend's existing `/blogs-<slug>/` route.

The import includes 146 published blog posts, 19 industrial tank and silo detail pages, 12 historical WooCommerce product records, 16 testimonials, ordinary pages and taxonomy data. It found 899 referenced or separately archived public media files. Two silo images were recovered from the older uploads directory. Seven unused template images are absent from the ZIP under `/wp-content/uploads/2024/05/`. Their filenames are `placeholder-45.png`, `placeholder-46.png`, `placeholder-47.png`, `placeholder-50.png`, `placeholder-53.png`, `placeholder-56.png`, and `placeholder-59.png`. The 12 historical WooCommerce records have no featured-image IDs or galleries in the SQL. The audited blog and industrial detail records have a body and a featured image, and their migrated media references resolve locally.

WordPress and Elementor plugin execution, WooCommerce checkout, and the old forms' submission backend are outside this frontend import. The frontend uses its existing forms and layout. The imported content retains safe rich text, images, tables and links. The archived public content and page metadata are available in the snapshot. The new frontend uses archived company, founder, director, technology, values and enquiry copy in its existing content slots. Other site copy follows the current frontend.

The production build passed. Local checks against it covered 382 URLs, including all 200 paths in the archived HTML sitemap, the published detail paths, the archive routes, and recorded aliases. The checks followed the published-record precedence for shared paths and checked canonical tags against the imported records. TypeScript passed. Responsive styling was reviewed in code. A visual comparison at desktop, tablet, and mobile sizes remains unverified.


## Extracted server folder

Run `python frontend-newtech-new/scripts/import_extracted_media.py` from the parent directory to use the contents of `newtechold`. This copied 499 additional original public media files to their original uploads paths and generated `data/legacyCompany.json` from the published copy. The header and footer use the archived white logo, while the About section uses the archived color logo. The existing layouts also use the original leadership and factory photos, 67 logos and four MP4 files. One MP4 is configured as a fallback source for the hero. Generated thumbnails already referenced by migrated pages remain available.
