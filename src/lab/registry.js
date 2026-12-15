const metaModules = import.meta.glob(["/labs/*/meta.js", "!/labs/_*/meta.js"], {
  eager: true,
  import: "default",
});
const entryModules = import.meta.glob(["/labs/*/index.jsx", "!/labs/_*/index.jsx"]);
const localeModules = import.meta.glob(["/labs/*/locales/*.json", "!/labs/_*/locales/*.json"], {
  import: "default",
});

export const CATEGORIES = ["games", "tools", "art", "quantum", "ai", "misc"];

const slugFromPath = (path) => path.split("/")[2];

export const LABS = Object.entries(metaModules)
  .map(([path, meta]) => ({ ...meta, slug: slugFromPath(path) }))
  .filter((lab) => import.meta.env.DEV || lab.status !== "draft")
  .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

export const findLab = (slug) => LABS.find((lab) => lab.slug === slug);

export const loadLabEntry = (slug) => entryModules[`/labs/${slug}/index.jsx`]();

export const labNamespace = (slug) => `lab-${slug}`;

export async function loadLabLocales(slug, i18n) {
  const namespace = labNamespace(slug);
  await Promise.all(
    ["en", "fr"].map(async (lng) => {
      const loader = localeModules[`/labs/${slug}/locales/${lng}.json`];
      if (!loader || i18n.hasResourceBundle(lng, namespace)) return;
      i18n.addResourceBundle(lng, namespace, await loader());
    })
  );
}

export const localized = (field, lng) => (field ? field[lng] ?? field.en : "");
